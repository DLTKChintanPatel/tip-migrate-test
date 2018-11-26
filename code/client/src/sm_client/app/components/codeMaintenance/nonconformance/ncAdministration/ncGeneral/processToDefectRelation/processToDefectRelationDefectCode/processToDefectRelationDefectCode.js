// LINT_TAG B91BBEB8123DB47EE097519297A9008D851278F8FF58AB75A708F3001C0EB2FF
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