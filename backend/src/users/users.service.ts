
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService implements OnModuleInit {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async onModuleInit() {
        await this.seedUsers();
    }

    async seedUsers() {
        const admin = await this.findOne('admin');
        if (!admin) {
            await this.create('admin', 'admin123', 'admin');
        }
        const manager = await this.findOne('manager');
        if (!manager) {
            await this.create('manager', 'manager123', 'archive_manager');
        }
    }

    async create(username: string, pass: string, role: string): Promise<User> {
        const newUser = new this.userModel({ username, password: pass, role });
        return newUser.save();
    }

    async findOne(username: string): Promise<User | undefined> {
        const user = await this.userModel.findOne({ username }).exec();
        return user || undefined;
    }
}
