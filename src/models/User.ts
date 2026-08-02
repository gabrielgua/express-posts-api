import {
  DataTypes,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute
} from 'sequelize'
import {
  AllowNull,
  Column,
  CreatedAt,
  Default,
  HasOne,
  IsEmail,
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
  Unique,
  UpdatedAt
} from 'sequelize-typescript'
import { Profile } from './Profile'

@Table({
  tableName: 'users',
  modelName: 'User',
  timestamps: true
})
export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  @IsUUID(4)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  @Column(DataTypes.UUID)
  declare id: CreationOptional<string>

  @Unique
  @IsEmail
  @AllowNull(false)
  @Column(DataTypes.STRING)
  get email(): string {
    return this.getDataValue('email')
  }

  set email(value: string) {
    this.setDataValue('email', value ? value.toLowerCase() : value)
  }

  @AllowNull(false)
  @Column(DataTypes.STRING)
  @Length({ min: 8, max: 255 })
  declare password: string

  @Default(true)
  @Column(DataTypes.BOOLEAN)
  declare is_active: CreationOptional<boolean>

  @CreatedAt
  @Column(DataTypes.DATE)
  declare created_at: CreationOptional<Date>

  @UpdatedAt
  @Column(DataTypes.DATE)
  declare updated_at: CreationOptional<Date>

  @HasOne(() => Profile, { foreignKey: 'user_id', onDelete: 'CASCADE' })
  declare profile?: NonAttribute<Profile>
}
