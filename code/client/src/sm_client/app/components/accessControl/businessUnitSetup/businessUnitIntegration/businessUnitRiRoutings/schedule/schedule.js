// LINT_TAG 15ECF39F1AB96C8E03068C80B6EF3925F388F0532C01D7292EE511CB162698A2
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriroutings.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<riroutingsschedule></riroutingsschedule>'
            } );
    } )
    .directive( 'riroutingsschedule', scheduleComponent );
export default schedule;
