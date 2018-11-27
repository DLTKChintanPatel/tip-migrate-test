// LINT_TAG 3BE87B70A6409B9E56EEE369BDFFFDE24417A3D4BD557A0487136F7F699E060C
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