import angular from 'angular';
import 'angular-ui-router';
import 'kylewelsby/angular-post-message';
import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';
import lodash from 'lodash';
import $log from 'hlog';

let appModule = angular.module('app', [
	'ui.router','ngPostMessage',
	Common.name,
	Components.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $stateProvider
            .state('app', {
                abstract:true,
                url: '/app',
                template: '<ui-view/>'
            });
    })
    .config(($logProvider) => {
        "use strict";
        $logProvider.debuEnabled=true;
    })
    .config((restServiceProvider) => {
        restServiceProvider.setBaseUrl('http://localhost:8080');
        restServiceProvider.setApiPath('/TipQAWeb/');
    })
    .config(['$httpProvider', ConfigureHttpProvider])

    .directive('app', AppComponent)

    .run(['PrintToConsole', function(PrintToConsole) {
        PrintToConsole.active = true;
    }]);


function ConfigureHttpProvider ($httpProvider) {
    $log.info('Configuring httpProvider');
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];
    $httpProvider.defaults.headers.common['Accept'] = 'application/json';
    $httpProvider.defaults.headers.common['Content-Type'] = 'application/json';
}


export default appModule;
