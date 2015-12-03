'use strict';
import $log from 'hlog';

class AppController {

    constructor(PrintToConsole, $scope) {
        this.debugger = PrintToConsole;
        this.$scope = $scope;
        this.messages = [];
        this.postData = {};

        this.$scope.$root.$on('$messageIncoming', function (event, data) {
      //      this.messages.push(angular.fromJson(data));

            $log.info('got ',angular.fromJson(data));
        });
        this.$scope.init = this.init();
    }

    get postData(){
    }

    set postData(data){
    }

    messageIncoming(event,data){
        $log.info("AppController.messageIncoming (event,data)",event,' ',angular.fromJson(data));
        this.postData = data;
    }

    sendMessage(){
        this.$scope.$emit('$messageOutgoing', angular.toJson({"message":"loaded"}));
    }

    init(){

    }
}




export default AppController;
