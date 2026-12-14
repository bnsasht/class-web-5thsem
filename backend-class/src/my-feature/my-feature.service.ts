import { Injectable } from "@nestjs/common";
import { UserData, UserDataType } from "./entity/user.entity.js";

@Injectable()
export class MyFeatureService {
    getUser(){
        return UserData;
 
    }
    createUser(userData: {name: string; email: string}){
     const newUser: UserDataType = {
      id: UserData.length + 1,
      name: userData.name ?? "Default Name",
      email: userData.email ?? "Default Email"
    }
    UserData.push(newUser)
    return newUser
    }
}
 