// LINT_TAG 12ABC155716F315EABA775A959FAFDC529516BA67748F42BF10B5F99E1E9F758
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitpodetail.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<podetailschedule></podetailschedule>'
            } );
    } )
    .directive( 'podetailschedule', scheduleComponent );
export default schedule;