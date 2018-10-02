// LINT_TAG 5D3DE4285186B641F82195C5709A5E6986DE9DE530765B8A97FA9D38C3D40D85
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCauseCodeRelationComponent from './ncTypeSetupCauseCodeRelation.component';
import ncTypeSetupCauseCodeRelationService from './ncTypeSetupCauseCodeRelation.svc';
import causeCodeFindForm from '../../../../common/causeCodeFindForm/causeCodeFindForm';

let nctypesetupcausecoderelation = angular.module( 'nctypesetupcausecoderelation', [
    'ui.router',
    'ui.bootstrap',
    'causecodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcausecoderelation', {
                "url":      '/nctypesetupcausecoderelation',
                "template": '<nctypesetupcausecoderelation></nctypesetupcausecoderelation>'
            } );
    } )
    .directive( 'nctypesetupcausecoderelation', ncTypeSetupCauseCodeRelationComponent )
    .factory( 'ncTypeSetupCauseCodeRelationService', ncTypeSetupCauseCodeRelationService.factory );
export default nctypesetupcausecoderelation;