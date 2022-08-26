// LINT_TAG 611C793AFD324644B5D39D41E9B2DADB93699B97418F6CE65E2F94747D08793A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitlabordatasyncschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<labordatasyncschedule></labordatasyncschedule>'
            } );
    } )
    .directive( 'labordatasyncschedule', scheduleComponent );
export default schedule;