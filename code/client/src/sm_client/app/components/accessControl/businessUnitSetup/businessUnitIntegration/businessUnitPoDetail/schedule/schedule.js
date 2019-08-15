// LINT_TAG 898C03C90B7736EC6E71FADD58E9941C07341995AF28E771B5A3EF4CE9795171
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