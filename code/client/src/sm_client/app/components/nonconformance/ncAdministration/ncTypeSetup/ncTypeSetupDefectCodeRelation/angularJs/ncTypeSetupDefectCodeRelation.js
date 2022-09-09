// LINT_TAG 5D3DE4285186B641F82195C5709A5E6986DE9DE530765B8A97FA9D38C3D40D85
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupDefectCodeRelationComponent from './ncTypeSetupDefectCodeRelation.component';
import ncTypeSetupDefectCodeRelationService from './ncTypeSetupDefectCodeRelation.svc';
import defectCodeFindForm from '../../../../common/defectCodeFindForm/defectCodeFindForm';

let nctypesetupdefectcoderelation = angular.module( 'nctypesetupdefectcoderelation', [
    'ui.router',
    'ui.bootstrap',
    'defectcodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupdefectcoderelation', {
                "url":      '/nctypesetupdefectcoderelation',
                "template": '<nctypesetupdefectcoderelation></nctypesetupdefectcoderelation>'
            } );
    } )
    .directive( 'nctypesetupdefectcoderelation', ncTypeSetupDefectCodeRelationComponent )
    .factory( 'ncTypeSetupDefectCodeRelationService', ncTypeSetupDefectCodeRelationService.factory );
export default nctypesetupdefectcoderelation;