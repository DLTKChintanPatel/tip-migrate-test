// LINT_TAG CBC40F060B7492780F6D997FB528AC983478E8D01EE7E9C2AB40C9CD213987A3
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
