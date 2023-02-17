// LINT_TAG 20A96EC0C92508CA262CFC7951699B567370FEB604AE60E050ABC51F7BDE8459
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import loginIdProgramCodeAccessComponent from './loginIdProgramCodeAccess.component';
import loginIdProgramCodeAccessService from './loginIdProgramCodeAccess.svc';

let loginIdProgramCodeAccess = angular.module('loginIdProgramCodeAccess', [
    'ui.router', 'dx', 'ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidprogramcodeaccess', {
                "url":      '/loginidprogramcodeaccess',
                "template": '<loginidprogramcodeaccess></loginidprogramcodeaccess>'
            });
    })
    .directive('loginidprogramcodeaccess', loginIdProgramCodeAccessComponent)
    .factory('loginIdProgramCodeAccessService', loginIdProgramCodeAccessService.factory);

export default loginIdProgramCodeAccess;
