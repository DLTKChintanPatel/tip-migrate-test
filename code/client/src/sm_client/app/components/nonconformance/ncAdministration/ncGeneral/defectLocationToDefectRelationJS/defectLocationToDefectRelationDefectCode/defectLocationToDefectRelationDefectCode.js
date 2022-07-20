// LINT_TAG D33D49E9208C1E5C5827607206149935B623FB7E083252797C1B736A5EB992E7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectLocationToDefectRelationDefectCodeComponent from './defectLocationToDefectRelationDefectCode.component';
import defectLocationToDefectRelationDefectCodeService from './defectLocationToDefectRelationDefectCode.svc';
import DefectCodeFindForm from '../../../../../common/defectCodeFindForm/defectCodeFindForm';

let defectlocationtodefectrelationdefectcode = angular.module( 'defectlocationtodefectrelationdefectcode', [
    'ui.router',
    'ui.bootstrap',
    DefectCodeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defectlocationtodefectrelation.defectlocationtodefectrelationdefectcode', {
                //"abstract": true,
                "url":      '/defectlocationtodefectrelationdefectcode',
                "template": '<defectlocationtodefectrelationdefectcode></defectlocationtodefectrelationdefectcode>'
            } );
    } )
    .directive( 'defectlocationtodefectrelationdefectcode', defectLocationToDefectRelationDefectCodeComponent )
    .factory( 'defectLocationToDefectRelationDefectCodeService', defectLocationToDefectRelationDefectCodeService.factory );
export default defectlocationtodefectrelationdefectcode;