// LINT_TAG B8625E7673B566A042352AE80C82BF618A76647F751F79BD83BAC5CB1E6014F7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitpodetailschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<podetailschedule></podetailschedule>'
            } );
    } )
    .directive( 'podetailschedule', scheduleComponent );
export default schedule;