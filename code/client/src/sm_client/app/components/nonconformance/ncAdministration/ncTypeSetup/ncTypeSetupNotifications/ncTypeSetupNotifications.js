// LINT_TAG EB1C5D559A28638A2A2E0A4625F531063E94B356DB5120E6CE6DBF01B78D1CEA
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