// LINT_TAG A090B9BB1F15D7386049FF9156E86E1E5A0F59646D77B6F17BEE70FAB4988FCF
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