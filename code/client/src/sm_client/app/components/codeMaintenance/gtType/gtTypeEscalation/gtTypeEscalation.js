// LINT_TAG 10731534A28D841FB6B9EA65B12A1FEECCB6A24098915669ACDF1233D720DA2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeEscalationComponent from './gtTypeEscalation.component';
import gtTypeEscalationService from './gtTypeEscalation.svc';

let gttypeescalation = angular.module( 'gttypeescalation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeescalation', {
                "url":      '/escalation',
                "template": '<gttypeescalation></gttypeescalation>'
            } );
    } )
    .directive( 'gttypeescalation', gtTypeEscalationComponent )
    .factory( 'gtTypeEscalationService', gtTypeEscalationService.factory );
export default gttypeescalation;