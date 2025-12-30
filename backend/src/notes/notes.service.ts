import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Note } from './entities/note.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const note = this.notesRepository.create({
      title: createNoteDto.title,
      content: createNoteDto.content,
    });

    if (createNoteDto.categoryIds && createNoteDto.categoryIds.length > 0) {
      note.categories = await this.categoriesRepository.findBy({
        id: In(createNoteDto.categoryIds),
      });
    }

    return this.notesRepository.save(note);
  }

  async findAll(archived?: boolean, categoryId?: string): Promise<Note[]> {
    const queryBuilder = this.notesRepository
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.categories', 'category')
      .orderBy('note.updatedAt', 'DESC');

    if (archived !== undefined) {
      queryBuilder.where('note.archived = :archived', { archived });
    }

    if (categoryId) {
      queryBuilder.andWhere('category.id = :categoryId', { categoryId });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Note> {
    const note = await this.notesRepository.findOne({
      where: { id },
      relations: ['categories'],
    });

    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }

    return note;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const note = await this.findOne(id);

    if (updateNoteDto.title) note.title = updateNoteDto.title;
    if (updateNoteDto.content) note.content = updateNoteDto.content;
    if (updateNoteDto.archived !== undefined) note.archived = updateNoteDto.archived;

    if (updateNoteDto.categoryIds !== undefined) {
      if (updateNoteDto.categoryIds.length > 0) {
        note.categories = await this.categoriesRepository.findBy({
          id: In(updateNoteDto.categoryIds),
        });
      } else {
        note.categories = [];
      }
    }

    return this.notesRepository.save(note);
  }

  async remove(id: string): Promise<void> {
    const result = await this.notesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
  }

  async archive(id: string): Promise<Note> {
    return this.update(id, { archived: true });
  }

  async unarchive(id: string): Promise<Note> {
    return this.update(id, { archived: false });
  }
}