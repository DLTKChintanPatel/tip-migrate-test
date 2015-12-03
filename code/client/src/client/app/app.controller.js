'use strict';
import $log from 'hlog';

class AppController {

    constructor(PrintToConsole, $rootScope) {
        this.debugger = PrintToConsole;
        this.postData = {};
        this.rootScope = $rootScope;
        this.rootScope.$on('$messageIncoming', this.messageIncoming());
    }

    messageIncoming(event,data){
        return () => {
            $log.info("AppController.messageIncoming (event,data)",event,' ',angular.fromJson(data));
            this.postData = data;
        };
    }

    sendMessage(){
        this.$scope.$emit('$messageOutgoing', angular.toJson({"response":"hi"}));
    }
}

export default AppController;
