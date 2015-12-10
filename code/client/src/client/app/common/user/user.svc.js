'use strict';
import $log from 'hlog';
import User from './user';

const REST = new WeakMap();


class UserService {

    constructor(dataService){
        REST.set(this,dataService);

        this.loginId = '';
        this.postMessageData = {};
        this.userData = {};
        this.user = {};
    }

    validateUser(initialData){
        this.postMessageData = angular.fromJson(initialData);
        $log.info("PostMessageData from $localStorage is: ",this.postMessageData);

        this.loginId = this.postMessageData.loginId;

        return REST.get(this).getUser(this.loginId).then(result => {
            this.userData = result.data;
            $log.info('Login got ',angular.fromJson(this.userData));

            if(!this.userData.isAuthenticated){
                throw "User is not authorized";
            }

            return new User(angular.merge({},this.postMessageData,this.userData));
        });
    }
}

export default UserService;
