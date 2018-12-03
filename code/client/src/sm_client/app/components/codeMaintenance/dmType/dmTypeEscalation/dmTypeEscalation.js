// LINT_TAG 10731534A28D841FB6B9EA65B12A1FEECCB6A24098915669ACDF1233D720DA2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeEscalationComponent from './dmTypeEscalation.component';
import dmTypeEscalationService from './dmTypeEscalation.svc';

let dmtypeescalation = angular.module( 'dmtypeescalation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeescalation', {
                "url":      '/escalation',
                "template": '<dmtypeescalation></dmtypeescalation>'
            } );
    } )
    .directive( 'dmtypeescalation', dmTypeEscalationComponent )
    .factory( 'dmTypeEscalationService', dmTypeEscalationService.factory );
export default dmtypeescalation;