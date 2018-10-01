// LINT_TAG 9E3906738368E86D36DF2958571509144631B4E5EFAF7D0DFEA32D486CFE6F9D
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
