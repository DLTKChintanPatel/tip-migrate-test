// LINT_TAG 64D1765FCF314A3FBE4FC11E759446296CA708FCEC726BEEBD474DDA3C8520BF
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
