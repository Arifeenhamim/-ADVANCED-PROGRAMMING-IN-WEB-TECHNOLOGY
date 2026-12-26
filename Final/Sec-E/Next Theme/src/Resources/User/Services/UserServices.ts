import { UserApiInstance } from "../API/UserApi";


class UserService {
  async getAllUsers({ ...params }) {
    const result = await UserApiInstance.getAllUsers({ ...params });
    return result;
  }

  async getUserById(id: string) {
    const result = await UserApiInstance.getUserById(id);
    return result;
  }

}
const UserServiceInstance = new UserService();
export { UserService, UserServiceInstance };