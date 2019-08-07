// LINT_TAG 59F6D922FD9D33820809828BA5487D014A43C4B9AF288A4C25CF4AC40FC80872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupNotificationsComponent from './ncTypeSetupNotifications.component';
import ncTypeSetupNotificationsService from './ncTypeSetupNotifications.svc';
import ncTypeSetupNotification from './ncTypeSetupNotification/ncTypeSetupNotification';

let nctypesetupnotifications = angular.module( 'nctypesetupnotifications', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupNotification.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupnotifications', {
                "abstract": true,
                "url":      '/notifications',
                "template": '<nctypesetupnotifications></nctypesetupnotifications>'
            } );
    } )
    .directive( 'nctypesetupnotifications', ncTypeSetupNotificationsComponent )
    .factory( 'ncTypeSetupNotificationsService', ncTypeSetupNotificationsService.factory );
export default nctypesetupnotifications;