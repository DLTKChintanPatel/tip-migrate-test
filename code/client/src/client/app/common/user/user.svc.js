'use strict';

import $log from 'hlog';

const HTTP = new WeakMap();
const Q = new WeakMap();
const TIMEOUT = new WeakMap();
const REST = new WeakMap();

class UserService {

    constructor($q,$http,$timeout,restService){
        HTTP.set(this,$http);
        Q.set(this,$q);
        TIMEOUT.set(this,$timeout);
        REST.set(this,restService);

        this.validLoginId = false;
        this.loginId = undefined;
    }

    isValid(aLoginId){
        $log.info('UserService.isValid(',aLoginId,')');


        if(!this.loginId || !angular.equals(aLoginId,this.loginId)){
            this.validLoginId = this.authenticate(aLoginId);
        }

        return this.validLoginId;
    }


    authenticate(loginId){
        let url = REST.get(this).getUrl()+'/login';

        HTTP.get(this).put(url, {loginId: loginId}).then(result => {
            let data = result.data;

            $log.info('authenticate got ',angular.fromJson(data));



        });
    }
}
export default UserService;
