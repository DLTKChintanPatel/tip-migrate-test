// LINT_TAG 381E755FB2A8B03E88221F2DB4E27B23C4A7347B8229CC3A2C0F9E030E176201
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