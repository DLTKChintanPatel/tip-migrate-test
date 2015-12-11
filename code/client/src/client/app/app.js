import angular from 'angular';
import 'angular-ui-router';
import 'gsklee/ngStorage';


import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';
import lodash from 'lodash';
import $log from 'hlog';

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
                        var aUser = userService.validateUser($localStorage.initialData);
                        return aUser;
                    }
                }
            });

    })
    .config(($logProvider) => {
        "use strict";
        $logProvider.debugEnabled=true;
    })
    .config((restServiceProvider) => {
        restServiceProvider.setBaseUrl('http://localhost:8080');
        restServiceProvider.setApiPath('/TipQAWeb/');
    })
    .config(['$httpProvider', ConfigureHttpProvider])

    .directive('app', AppComponent)

    .run(
        ['PrintToConsole', function(PrintToConsole) {
            PrintToConsole.active = true;
        }])

    .run( ($state,$rootScope, $stateParams) => {
        "use strict";
        $rootScope.$on('$stateChangeError',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            $state.get('error').error = error;
            $state.go('error');
        });

        // It's very handy to add references to $state and $stateParams to the $rootScope
        // so that you can access them from any scope within your applications.For example,
        // <li ng-class="{ active: $state.includes('contacts.list') }"> will set the <li>
        // to active whenever 'contacts.list' or one of its decendents is active.
        //https://github.com/angular-ui/ui-router/blob/gh-pages/sample/app/app.js
        $rootScope.$state = $state;
        $rootScope.$stateParams = $stateParams;

    })

function ConfigureHttpProvider ($httpProvider) {
    $log.info('Configuring httpProvider');
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];
    $httpProvider.defaults.headers.common['Accept'] = 'application/json';
    $httpProvider.defaults.headers.common['Content-Type'] = 'application/json';
}

export default appModule;
