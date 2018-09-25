// LINT_TAG D9044E6C1575CAB81F44316D70720A915785FEFFA2533EA4953EA2D2687A04F7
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
            .state( 'app.nctypesetup.nctypesetupescalation', {
                "url":      '/escalation',
                "template": '<nctypesetupescalation></nctypesetupescalation>'
            } );
    } )
    .directive( 'nctypesetupescalation', ncTypeSetupEscalationComponent )
    .factory( 'ncTypeSetupEscalationService', ncTypeSetupEscalationService.factory );
export default nctypesetupescalation;