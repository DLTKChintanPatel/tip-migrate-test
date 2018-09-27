// LINT_TAG 8A3F0D7DB94B25F4865D3619344516DBD4BE72A4C6621425FAA479BAA79D390
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import loginIdProjectAccessComponent from './loginIdProjectAccess.component';
import loginIdProjectAccessService from './loginIdProjectAccess.svc';

let loginIdProjectAccess = angular.module('loginIdProjectAccess', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidprojectaccess', {
                url: '/loginidprojectaccess',
                template: '<loginidprojectaccess></loginidprojectaccess>'
            });
    })
.directive('loginidprojectaccess', loginIdProjectAccessComponent)
.factory('loginIdProjectAccessService', loginIdProjectAccessService.factory);

export default loginIdProjectAccess;
