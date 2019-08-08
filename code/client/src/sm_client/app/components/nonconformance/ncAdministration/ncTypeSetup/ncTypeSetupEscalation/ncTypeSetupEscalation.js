// LINT_TAG 96C9C8D8660344DC0B175975404D29A9CC8C856981522D074B1C2DF64DD0A4D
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