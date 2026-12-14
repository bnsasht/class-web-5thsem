import { Body, Controller, Get } from "@nestjs/common";
export interface UserDataType{
    id: number;
    name: string;
    email: string;
}
export const UserData: UserDataType[] = [
    { id: 1, name: 'Alice', email: 'alice@gmail.com'},
    { id: 2, name: 'Bob', email: 'bob@gmail.com'},
    { id: 3, name: 'Dan', email: 'dan@gmail.com'},

]

@Controller ('my-feature') //localhost<PORT>/my-feature //prefix
export class MyFeatureController {
    @Get("/show")  // localhost<PORT>/my-feature/show
    getSomething() {
        return "Hello from my feature";
    }

    @Get("/") //localhost<PORT>/my-feature
    createUser(
        @Body() userData: { name: string; email: string} //client body
    ){
        const newUser: UserDataType = {
            id: UserData.length + 1,
            name: userData.name ?? "Default Name",
            email: userData.email ?? "Default email"
        }
        UserData.push(newUser)
        return newUser
    }
}
