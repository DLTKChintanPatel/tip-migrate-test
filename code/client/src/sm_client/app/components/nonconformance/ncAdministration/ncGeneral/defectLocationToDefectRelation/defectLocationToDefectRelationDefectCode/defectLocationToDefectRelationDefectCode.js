// LINT_TAG D96D14418C5648B9E15B763189758924E01D089EF7BC306A37AC99E7AA79F4A4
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