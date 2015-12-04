import angular from 'angular';
import 'angular-ui-router';
import 'kylewelsby/angular-post-message';
import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';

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
    .directive('app', AppComponent)
    .config(($logProvider) => {
        "use strict";
        $logProvider.debuEnabled=true;
    }).run(['PrintToConsole', function(PrintToConsole) {
        PrintToConsole.active = true;
    }]);


export default appModule;
