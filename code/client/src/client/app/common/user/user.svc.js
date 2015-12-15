'use strict';
import $log from 'hlog';
import User from './user';

const REST = new WeakMap();

class UserService {

    constructor(dataService,  $localStorage){
        REST.set(this,dataService);

        this.loginId = '';
        this.postMessageData = {};
        this.userData = {};
        this.user = {};
        this.$localStorage = $localStorage;
    }


    //TODO: Wrap this entier thing in a promise so we can reject it to force the router to re-resolve
    validateUser(initialData){
        this.postMessageData = angular.fromJson(initialData);
        $log.info("PostMessageData from $localStorage is: ",this.postMessageData);

        this.loginId = this.postMessageData.loginId;

        /*
        I know the below is cut and pasted. someone can tweak this. but for future use remove it anywa
        TODO: remove after dev or incorporate it into a proper $httpBackend
        TODO: Yes it's horrible. but login method takes 1 parameter, and not a url,  so we get a copy n paste
         */

        if(this.postMessageData.dummyLogin){
            return REST.get(this).getHttp().get('./user.json').then(result => {
                this.userData = result.data;
                $log.info('Login got ', angular.fromJson(this.userData));

                if (!this.userData.isAuthenticated) {
                    throw "User is not authorized";
                }

                this.user = new User(angular.merge({}, this.postMessageData, this.userData), this.$localStorage);
                REST.get(this).setUser(this.user);

                //flush storage
                this.$localStorage.$reset();

                return this.user;
            });
        }else {

            return REST.get(this).login(this.loginId).then(result => {
                this.userData = result.data;
                $log.info('Login got ', angular.fromJson(this.userData));

                if (!this.userData.isAuthenticated) {
                    throw "User is not authorized";
                }

                this.user = new User(angular.merge({}, this.postMessageData, this.userData), this.$localStorage);
                REST.get(this).setUser(this.user);

                //flush storage
                this.$localStorage.$reset();

                return this.user;
            });
        }
    }

    static factory(dataService, $localStorage) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new UserService(dataService,$localStorage);
    }
}

export default UserService;
