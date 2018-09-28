// LINT_TAG F277F8F84C36685CC0D4BA2E82AC483716ED029E84898BBEE8D617265BC11E3E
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
