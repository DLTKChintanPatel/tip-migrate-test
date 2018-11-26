// LINT_TAG 10731534A28D841FB6B9EA65B12A1FEECCB6A24098915669ACDF1233D720DA2C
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