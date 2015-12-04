'use strict';
import $log from 'hlog';

class AppController {

    constructor(PrintToConsole, $scope) {
        this.debugger = PrintToConsole;
        this.$scope = $scope;
        this.messages = [];
        this.postData = {};

        //bind the service to the incoming message
        this.$scope.$root.$on('$messageIncoming', this.onMessage);
    }

    onMessage(event,data){
        $log.info('got ',angular.fromJson(data));
    }

    get postData(){
    }

    set postData(data){
    }

    messageIncoming(event,data){
        $log.info("AppController.messageIncoming (event,data)",event,' ',angular.fromJson(data));
        this.postData = data;
    }
}




export default AppController;
