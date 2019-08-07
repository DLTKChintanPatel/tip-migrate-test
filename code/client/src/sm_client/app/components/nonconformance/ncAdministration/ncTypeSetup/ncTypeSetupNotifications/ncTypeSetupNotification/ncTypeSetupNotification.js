// LINT_TAG 59F6D922FD9D33820809828BA5487D014A43C4B9AF288A4C25CF4AC40FC80872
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