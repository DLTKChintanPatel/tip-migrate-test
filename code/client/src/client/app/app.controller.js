'use strict';
import $log from 'hlog';

class AppController {

    constructor(PrintToConsole, $scope, UserService) {
        this.debugger = PrintToConsole;
        this.$scope = $scope;
        this.postData = {};
        this.userService = UserService;

        //bind the service to the incoming message
        this.$scope.$root.$on('$messageIncoming', (event, data) => {
            $log.info('got ', angular.fromJson(data));

            this.postData = data;

            if (!this.userService.isValid(this.postData.loginId)) {
                location.url = '#/';
            }
        });
    }
}




export default AppController;
