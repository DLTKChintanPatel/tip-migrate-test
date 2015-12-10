'use strict';
import $log from 'hlog';
import User from './user';

const HTTP = new WeakMap();
const REST = new WeakMap();


class UserService {

    constructor($http,restService){
        HTTP.set(this,$http);
        REST.set(this,restService);

        this.loginId = '';
        this.postMessageData = {};
        this.userData = {};
        this.user = {};
    }

    validateUser(initialData){
        let url = REST.get(this).getUrl()+'iframe/login';

        this.postMessageData = angular.fromJson(initialData);
        $log.info("PostMessageData from $localStorage is: ",this.postMessageData);

        this.loginId = this.postMessageData.loginId;

        $log.info('UserService.authenticate(',this.loginId,') via url ',url);


        return HTTP.get(this).put(url, {loginId: this.loginId}).then(result => {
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
