'use strict';
import $log from 'hlog';

//we may still need this stuff in order to handle the close message/etc.


class AppController {

    constructor($scope, UserService) {
        this.$scope = $scope;

        this.userService = UserService;

        /*
        //bind the service to the incoming message
        this.$scope.$root.$on('$messageIncoming', (event, data) => {
            $log.info('got ', angular.fromJson(data));

            this.userService.messagePostData = data;

            if (!this.userService.isValid()) {
                $log.info('');
                location.url = '#/';
            }else{
                this.activate();
            }
        });
        */
    }

    activate(){
        $log.info("Activate");
    }
}

export default AppController;
