// LINT_TAG 42535D0AD51452C6B3CFD42019BBC393D4C5BF6035492E5E18B3EB77130956F0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import processToDefectRelationDefectCodeComponent from './processToDefectRelationDefectCode.component';
import processToDefectRelationDefectCodeService from './processToDefectRelationDefectCode.svc';
import DefectCodeFindForm from '../../../../../common/defectCodeFindForm/defectCodeFindForm';

let processtodefectrelationdefectcode = angular.module( 'processtodefectrelationdefectcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtodefectrelation.processtodefectrelationdefectcode', {
                //"abstract": true,
                "url":      '/processtodefectrelationdefectcode',
                "template": '<processtodefectrelationdefectcode></processtodefectrelationdefectcode>'
            } );
    } )
    .directive( 'processtodefectrelationdefectcode', processToDefectRelationDefectCodeComponent )
    .factory( 'processToDefectRelationDefectCodeService', processToDefectRelationDefectCodeService.factory );
export default processtodefectrelationdefectcode;