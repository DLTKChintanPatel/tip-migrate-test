'use strict';
import $log from 'hlog';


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
