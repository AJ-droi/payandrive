import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'conversation_sessions' })
export class ConversationSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 24, unique: true })
  phoneNumber!: string;

  @Column({ length: 80 })
  currentStep!: string;

  @Column({ type: 'jsonb', default: {} })
  data!: Record<string, unknown>;
}
