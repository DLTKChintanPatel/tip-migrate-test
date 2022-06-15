// LINT_TAG 927A077F47FDE7B3EB5519473B1F03426D00507817FD247CF9010D900E3BBC12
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