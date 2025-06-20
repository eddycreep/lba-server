import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Applicant {
    @PrimaryGeneratedColumn()
    uid: number;

    @Column({ type: "varchar", length: 40, default: '', nullable: false })
    first_name: string;

    @Column({ type: "varchar", length: 40, default: '', nullable: false })
    last_name: string;

    @Column({ nullable: false, unique: true })
    email: string;

    @Column({ nullable: false, unique: true })
    phone_number: string;

    @Column({ type: "varchar", length: 60, default: '', nullable: false })
    interest: string;

    @Column({ type: "varchar", length: 255, nullable: false })
    cv: string;

    @Column({ type: 'timestamp', nullable: false, default: () => 'CURRENT_TIMESTAMP'})
    insertedAt: Date;

    @Column({ type: 'timestamp', nullable: false, onUpdate: 'CURRENT_TIMESTAMP', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt: Date;
}