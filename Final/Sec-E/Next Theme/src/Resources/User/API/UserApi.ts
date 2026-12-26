import { getAxios } from "@/config/axios-config";


class UserApi {
  async getAllUsers({ ...params }) {
    try {
      const response = await getAxios({
        url: `/users`,
        params: params ,
        method: "GET",
      });
      return response;
    } catch (e) {
      throw e;
    }
  }

  async getUserById(id: string) {
    try {
      const response = await getAxios({
        url: `/users/${id}`,
        method: "GET",
      });
      return response;
    } catch (e) {
      throw e;
    } 
  }

}

const UserApiInstance = new UserApi();
export { UserApi, UserApiInstance };