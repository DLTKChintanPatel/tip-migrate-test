// LINT_TAG F07D342CFCB40754CEA5BB4CACF1C06E9C449B31C812F48BAAE36ED0288BF1CE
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