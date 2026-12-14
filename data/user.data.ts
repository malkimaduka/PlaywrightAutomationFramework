import { User } from "../types/user.type";
import { ENV } from "../config/env.config";

export function getUserdata(): User {

    return {
        emailAddress: ENV.EMAIL,
        password: ENV.PASSWORD,
        fullName: ENV.USER_FULL_NAME
    };
}
