// LINT_TAG 939B4F9083DC2CAF1A1F61F23039D2BD3E79011581375EDEA4F5A14F4246AC16
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupEscalationComponent from './ncTypeSetupEscalation.component';
import ncTypeSetupEscalationService from './ncTypeSetupEscalation.svc';

let nctypesetupescalation = angular.module( 'nctypesetupescalation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupnotifications.escalation', {
                "url":      '/escalation',
                "template": '<nctypesetupescalation></nctypesetupescalation>'
            } );
    } )
    .directive( 'nctypesetupescalation', ncTypeSetupEscalationComponent )
    .factory( 'ncTypeSetupEscalationService', ncTypeSetupEscalationService.factory );
export default nctypesetupescalation;