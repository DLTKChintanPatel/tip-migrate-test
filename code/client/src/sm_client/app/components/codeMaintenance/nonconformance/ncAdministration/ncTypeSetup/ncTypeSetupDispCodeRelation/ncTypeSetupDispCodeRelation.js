// LINT_TAG E212749A0800B0DAC74700B90DD5B35635E0B7FBAE50C4822A771EE9190CAD6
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