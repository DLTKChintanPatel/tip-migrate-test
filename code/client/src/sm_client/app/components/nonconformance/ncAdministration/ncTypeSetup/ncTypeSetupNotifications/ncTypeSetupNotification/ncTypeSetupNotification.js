// LINT_TAG 49384FD8D091EBB3097419AB3FFBFD81AD619E6C1C828EDCAB899D0B1BCBE476
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupNotificationComponent from './ncTypeSetupNotification.component';
import ncTypeSetupNotificationService from './ncTypeSetupNotification.svc';

let nctypesetupnotification = angular.module( 'nctypesetupnotification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.nctypesetup.nctypesetupnotifications.notification', {
                "url":      '/notification',
                "template": '<nctypesetupnotification></nctypesetupnotification>'
            } );
    } )
    .directive( 'nctypesetupnotification', ncTypeSetupNotificationComponent )
    .factory( 'ncTypeSetupNotificationService', ncTypeSetupNotificationService.factory );
export default nctypesetupnotification;