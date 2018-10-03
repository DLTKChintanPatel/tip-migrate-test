// LINT_TAG 1ED6CD3042ADA30278F2C4982B7317FB3685C714D9C20AAB69707FE1065A5B45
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