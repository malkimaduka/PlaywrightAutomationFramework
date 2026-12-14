import { User } from "../types/user.type";

export function getUserdata(): User {

    const emailAddress = process.env.EMAIL;
    const password = process.env.PASSWORD;

    return {
        emailAddress,
        password,
        fullName: "Jatin Shharma"
    };
}
