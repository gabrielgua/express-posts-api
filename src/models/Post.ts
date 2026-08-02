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
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt
} from 'sequelize-typescript'
import { Profile } from './Profile'

@Table({
  tableName: 'posts',
  modelName: 'Post'
})
export class Post extends Model<InferAttributes<Post>, InferCreationAttributes<Post>> {
  @IsUUID(4)
  @PrimaryKey
  @Column(DataTypes.UUID)
  @Default(DataTypes.UUIDV4)
  declare id: CreationOptional<string>

  @Column(DataTypes.STRING)
  @AllowNull(false)
  @Length({ min: 5, max: 255 })
  declare title: string

  @AllowNull(false)
  @Column(DataTypes.TEXT)
  declare description: string

  @AllowNull(false)
  @Column(DataTypes.TEXT)
  declare content: string

  @AllowNull(false)
  @Default(true)
  @Column(DataTypes.BOOLEAN)
  declare is_published: CreationOptional<boolean>

  @AllowNull(false)
  @CreatedAt
  @Column(DataTypes.DATE)
  declare created_at: CreationOptional<Date>

  @AllowNull(false)
  @UpdatedAt
  @Column(DataTypes.DATE)
  declare updated_at: CreationOptional<Date>

  @AllowNull(false)
  @Column(DataTypes.UUID)
  @ForeignKey(() => Profile)
  declare profile_id: string

  @BelongsTo(() => Profile)
  declare author?: InferAttributes<Profile>
}
