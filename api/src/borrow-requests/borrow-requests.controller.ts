import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common'
import { BorrowStatus } from '../generated/prisma/client.js'
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js'
import { RolesGuard } from '../auth/roles.guard.js'
import { Roles } from '../auth/roles.decorator.js'
import { BorrowRequestsService } from './borrow-requests.service.js'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js'

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @Post()
  create(@Req() req: { user: { userId?: string; sub?: string } }, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.userId ?? req.user.sub!, dto)
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAll() { return this.service.findAll() }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  update(@Param('id') id: string, @Body() body: { status: BorrowStatus; returnedAt?: string }) {
    return this.service.updateStatus(id, body.status, body.returnedAt)
  }
}
