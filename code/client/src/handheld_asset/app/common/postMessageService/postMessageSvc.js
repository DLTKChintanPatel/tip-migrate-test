/**
 * Created by cmorton on 12/4/15.
 */
'use strict';

// we will have to have a promise here

class PostMessageService {

    constructor(){
        this.messages = [];
    }



    static dataFactory () {
        return new PostMessageService();
    }
}

//PostMessageService.dataFactory.$inject = ['$http'];

angular.module('app.PostMessageService', [])
    .factory('PostMessageService', PostMessageService.dataFactory);

export {PostMessageService};




        /*
         export default angular.module('iframeCommunicationApp')
         .factory('postMessageService', PostMessageService);
, function($rootScope) {
        var $messages = [];
        var api = {
            messages: function(_message_) {
                if (_message_) {
                    $messages.push(_message_);
                    $rootScope.$apply();
                }
                return $messages;
            },
            outgoing: function(message) {
                $rootScope.$broadcast('outgoingMessage', message);
            }
        };
        return api;
    });
            */
