// LINT_TAG EC88110018A2F45AA1D3B974943CF95226B0B7B5C5194AD9B302A5EF46F98057
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCATypeRelationComponent from './ncTypeSetupCATypeRelation.component';
import ncTypeSetupCATypeRelationService from './ncTypeSetupCATypeRelation.svc';

let nctypesetupcatyperelation = angular.module( 'nctypesetupcatyperelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcatyperelation', {
                //"abstract": true,
                "url":      '/catyperelation',
                "template": '<nctypesetupcatyperelation></nctypesetupcatyperelation>'
            } );
    } )
    .directive( 'nctypesetupcatyperelation', ncTypeSetupCATypeRelationComponent )
    .factory( 'ncTypeSetupCATypeRelationService', ncTypeSetupCATypeRelationService.factory );
export default nctypesetupcatyperelation;