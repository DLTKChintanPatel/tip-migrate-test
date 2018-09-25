// LINT_TAG 651A3B312E71F220FB73849498B889C855589FFEB8FC2A83D639BB022E1F8625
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