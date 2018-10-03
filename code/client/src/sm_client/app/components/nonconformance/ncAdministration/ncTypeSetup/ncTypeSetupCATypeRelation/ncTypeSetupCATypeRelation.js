// LINT_TAG FACCD5A5FD15DA069BCB03ECAC261D7D222A3F6DC19DA64F8B0F7B8F0FF651EA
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