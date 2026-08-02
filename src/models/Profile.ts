import {
  DataTypes,
  type CreationOptional,
  type ForeignKey as ForeignKeyBrand,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute
} from 'sequelize'
import {
  AllowNull,
  BelongsTo,
  Column,
  CreatedAt,
  Default,
  ForeignKey,
  HasMany,
  IsUUID,
  Model,
  PrimaryKey,
  Table,
  Unique,
  UpdatedAt
} from 'sequelize-typescript'
import { User } from './User'
import { Post } from './Post'

@Table({
  tableName: 'profiles',
  modelName: 'Profile'
})
export class Profile extends Model<InferAttributes<Profile>, InferCreationAttributes<Profile>> {
  @IsUUID(4)
  @PrimaryKey
  @Default(DataTypes.UUIDV4)
  @Column(DataTypes.UUID)
  declare id: CreationOptional<string>

  @AllowNull(false)
  @Column(DataTypes.STRING)
  declare username: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  declare first_name: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  declare last_name: string

  @AllowNull(true)
  @Column(DataTypes.STRING)
  declare avatar_url: CreationOptional<string | null>

  @CreatedAt
  @AllowNull(false)
  @Column(DataTypes.DATE)
  declare created_at: CreationOptional<Date>

  @UpdatedAt
  @AllowNull(false)
  @Column(DataTypes.DATE)
  declare updated_at: CreationOptional<Date>

  @Unique
  @AllowNull(false)
  @ForeignKey(() => User)
  @Column(DataTypes.UUID)
  declare user_id: ForeignKeyBrand<string>

  @BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'CASCADE' })
  declare user?: NonAttribute<User>

  @HasMany(() => Post)
  declare posts?: InferAttributes<Post>[]
}
