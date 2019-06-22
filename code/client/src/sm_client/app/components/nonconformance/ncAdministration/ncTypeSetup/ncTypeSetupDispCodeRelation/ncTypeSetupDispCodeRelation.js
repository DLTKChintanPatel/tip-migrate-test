// LINT_TAG 5D3DE4285186B641F82195C5709A5E6986DE9DE530765B8A97FA9D38C3D40D85
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupDispCodeRelationComponent from './ncTypeSetupDispCodeRelation.component';
import ncTypeSetupDispCodeRelationService from './ncTypeSetupDispCodeRelation.svc';
import dispositionCodeFindForm from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';

let nctypesetupdispcoderelation = angular.module( 'nctypesetupdispcoderelation', [
    'ui.router',
    'ui.bootstrap',
    'dispositioncodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupdispcoderelation', {
                "url":      '/nctypesetupdispcoderelation',
                "template": '<nctypesetupdispcoderelation></nctypesetupdispcoderelation>'
            } );
    } )
    .directive( 'nctypesetupdispcoderelation', ncTypeSetupDispCodeRelationComponent )
    .factory( 'ncTypeSetupDispCodeRelationService', ncTypeSetupDispCodeRelationService.factory );
export default nctypesetupdispcoderelation;