// LINT_TAG 621D2E723B804D6891BEE353FF5C43EE9BDE75CF9FFF1285789FEBACA64E7A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitriroutingsschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<riroutingsschedule></riroutingsschedule>'
            } );
    } )
    .directive( 'riroutingsschedule', scheduleComponent );
export default schedule;
