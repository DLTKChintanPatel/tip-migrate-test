// LINT_TAG 91482EB6548522E601F73283B0E0EB285FC9EC6BAAB3D73897E2EF00F77F1D49
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import scheduleComponent from './schedule.component';
import LoginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
let schedule = angular.module( 'businessunitdpmresultsschedule', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.schedule', {
                //"abstract": true,
                "url":      '/schedule',
                "template": '<businessunitdpmresultsschedule></businessunitdpmresultsschedule>'
            } );
    } )
    .directive( 'businessunitdpmresultsschedule', scheduleComponent );
export default schedule;
