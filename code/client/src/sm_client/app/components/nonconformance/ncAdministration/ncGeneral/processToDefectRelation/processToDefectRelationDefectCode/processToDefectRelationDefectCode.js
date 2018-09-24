// LINT_TAG A11D8B4373FBDBC788A775D2B7FF5D31A7DBDE4AA7AC2EB47113352245412F5B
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