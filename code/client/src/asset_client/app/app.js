import angular from 'angular';
import 'angular-ui-router';
import 'gsklee/ngStorage';

import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';
import lodash from 'lodash';
import $log from 'hlog';
import Grid from './components/grid/grid';

let appModule = angular.module('app', [
	'ui.router','ngStorage','ui.bootstrap','grid',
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
                template: '<div ui-view></div>',
                resolve: {
                    dataService: 'dataService',
                    userService: 'userService',
                    user: function(userService, dataService, $localStorage){
                        "use strict";

                      var userObj = dataService.getUserFromServer().then(data => { 
                                console.log("User Data: ",data.data);
                                let myuser = userService.validateUser(data.data);
                                console.log("User Data let: ",myuser);
                                return myuser;
                            });

                        return userObj;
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
        restServiceProvider.setApiPath('/TipQAWeb/');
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
    })
    .filter('startFrom', function () {
        return function (input, start) {
            start = +start; //parse to int
            if(typeof input != "undefined"){
                return input.slice(start);
            }
        };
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
