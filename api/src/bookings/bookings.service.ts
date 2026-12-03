import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { BookingStatus } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateBookingDto } from './dto/create-booking.dto.js'

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime)
    const endTime = new Date(dto.endTime)
    if (endTime <= startTime) throw new ConflictException('End time must be after start time')
    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } })
    if (!space) throw new NotFoundException('Space not found')
    const date = new Date(dto.date)
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date,
        status: { in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    })
    if (conflict) throw new ConflictException('This space is already booked for the selected time')
    return this.prisma.booking.create({
      data: { userId, spaceId: dto.spaceId, date, startTime, endTime },
      include: { space: true },
    })
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { user: { select: { id: true, name: true, email: true } }, space: true },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    })
  }
}
