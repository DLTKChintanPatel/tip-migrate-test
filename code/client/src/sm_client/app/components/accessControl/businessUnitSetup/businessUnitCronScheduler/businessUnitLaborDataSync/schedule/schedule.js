// LINT_TAG DCF9D4500174813F9FC7CEA038D744A7E94B20616A78787226305451C2FE3136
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