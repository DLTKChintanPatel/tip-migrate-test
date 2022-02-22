// LINT_TAG 67B6591B4D6D8371ED680770227DF439A43BBF5B3BFA1F558F8FF4F8EA1B409D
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
