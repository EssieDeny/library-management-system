import { Injectable, NotFoundException } from '@nestjs/common'
import { BorrowStatus } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js'
import { calculateFine } from './fine-calculator.js'

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: { userId, bookId: dto.bookId, dueDate: new Date(dto.dueDate) },
      include: { book: true },
    })
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: { select: { id: true, name: true, email: true } }, book: true },
      orderBy: { requestDate: 'desc' },
    })
  }

  async updateStatus(id: string, status: BorrowStatus, returnedAt?: string) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException('Borrow request not found')
    const returnDate = returnedAt ? new Date(returnedAt) : (status === BorrowStatus.RETURNED ? new Date() : undefined)
    const fineAmount = status === BorrowStatus.RETURNED && returnDate
      ? calculateFine(existing.dueDate, returnDate, 1)
      : existing.fineAmount
    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status, ...(returnDate ? { returnedAt: returnDate } : {}), fineAmount },
      include: { user: { select: { id: true, name: true, email: true } }, book: true },
    })
  }
}
