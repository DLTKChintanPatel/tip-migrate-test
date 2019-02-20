// LINT_TAG 55F7811CAFBF087435A170D8AAC955D05C1CB2A2689176979BE79D98922018A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import scheduleService from './schedule.svc';
import LoginIdFindForm  from '../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'schedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<schedule></schedule>'
            } );
    } )
    .directive( 'schedule', scheduleComponent )
    .factory( 'scheduleService', scheduleService.factory );
export default schedule;