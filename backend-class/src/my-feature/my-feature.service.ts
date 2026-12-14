import { Injectable } from "@nestjs/common";
import { UserData, UserDataType } from "./entity/user.entity.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Injectable()
export class MyFeatureService {
    getUser(){
        return UserData;
 
    }
    createUser(userData: CreateUserDto){
     const newUser: UserDataType = {
      id: UserData.length + 1,
      name: userData.name ?? "Default Name",
      email: userData.email ?? "Default Email"
    }
    UserData.push(newUser)
    return newUser
    }

    getUserById(id: string) {
  return { message: `User with id ${id}` };
}

updateUser(id: string, userData: UpdateUserDto) {
  return { message: `User ${id} updated`, data: userData };
}

deleteUser(id: string) {
  return id === '123' ? 'Deleted' : 'Not Deleted';
}
}