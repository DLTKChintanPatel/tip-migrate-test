'use strict';

const USER_DATA = new WeakMap();
class User {

    constructor(data){
        USER_DATA.set(this,data);
    }

    getUserData(){
        return USER_DATA.get(this);
    }

    getUserValue(key){
        return getUserData().key;
    }

    getLoginId(){
        return getUserValue('loginId');
    }
}

export default User;
