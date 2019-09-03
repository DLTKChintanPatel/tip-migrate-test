// LINT_TAG 8FECF20E97D83B0A1292F070CF6D4E65A57F7A51D9C719D3CB778D77CFA9A5B5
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
