import angular from 'angular';
import 'angular-ui-router';
import 'gsklee/ngStorage';

import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';
import lodash from 'lodash';
import $log from '../hiram-logger.js';

let appModule = angular.module('app', [
	'ui.router','ngStorage',
	Common.name,
	Components.name
])
    .config(($stateProvider, $localStorageProvider)=>{

        /*
        Because we are using components , ui-router cannot inject the values into constructors
        because the constructors are created outside the routers scope. We have to stash the resolved value
        back into the service because the service will be injectiable via $inject
         */
        $stateProvider
            .state('app', {
                abstract:true,
                url: '/app',
                template: '<ui-view/>',
                resolve: {
                    userService: 'userService',
                    user: function(userService, $localStorage){
                        "use strict";
                        $log.info("in /app resolve, valdiating user");
                        $localStorage.$sync();
                        var aUser = userService.validateUser($localStorage.initialData);
                        return aUser;
                    }
                }
            });

    })
    .config(($logProvider) => {
        "use strict";
        $logProvider.debuEnabled=true;
    })
    .config((restServiceProvider) => {
		/**
		 * For GE, remove the base URL and leave it blank
		 */
        restServiceProvider.setBaseUrl('http://localhost:8080'); 
        restServiceProvider.setApiPath('/TipQAWebProficy/');
    })
    .config(['$httpProvider', ConfigureHttpProvider])

    .directive('app', AppComponent)

    .run(
        ['PrintToConsole', function(PrintToConsole) {
        PrintToConsole.active = true;
    }])

    .run( ($state,$rootScope, $templateCache) => {
        "use strict";
        let deRegistrationCallback = $rootScope.$on('$stateChangeError',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            //$state.get('error').error = error;
            if(error === "NoPostMessageData"){
                $log.info("Post Message not loaded yet. moving to a waiting state.");
                $state.go('waiting');   //go to a waiting state, blank page like app.html 
            } else {   
                $state.go('error', {data: error});
            }
        });

        $rootScope.$on('$stateChangeSuccess',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            $state.previousState = fromState;
        });
        $rootScope.$on('$destroy',deRegistrationCallback);
        
        //Trying to resolve the problem of Chrome caching html.
        // //http://opensourcesoftwareandme.blogspot.com/2014/02/safely-prevent-template-caching-in-angularjs.html
        //Causes problems with ncReassign. 
        // $rootScope.$on('$viewContentLoaded', function() {
        //     $templateCache.removeAll();
        // });       
    });

function ConfigureHttpProvider ($httpProvider) {
    $log.info('Configuring httpProvider');
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];
    $httpProvider.defaults.headers.common['Accept'] = 'application/json';
    $httpProvider.defaults.headers.common['Content-Type'] = 'application/json';
}

export default appModule;
