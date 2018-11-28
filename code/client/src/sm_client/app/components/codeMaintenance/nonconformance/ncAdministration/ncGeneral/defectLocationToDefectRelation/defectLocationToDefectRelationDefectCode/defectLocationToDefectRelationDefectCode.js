// LINT_TAG 397ABD69FBDE1ED68C9B0F78DDC8AD4389CBBF1AEB6974DF0CAB88ED4B4685E6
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
    'ui.bootstrap'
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