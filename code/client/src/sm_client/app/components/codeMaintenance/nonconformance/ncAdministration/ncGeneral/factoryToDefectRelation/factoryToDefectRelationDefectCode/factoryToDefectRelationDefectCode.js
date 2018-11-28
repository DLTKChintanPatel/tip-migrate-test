// LINT_TAG 8528715AE7A86EE74215A961448CD9787DC2866B20D1673FA611B8A301A12BE2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationDefectCodeComponent from './factoryToDefectRelationDefectCode.component';
import factoryToDefectRelationDefectCodeService from './factoryToDefectRelationDefectCode.svc';
import DefectCodeFindForm from '../../../../../common/defectCodeFindForm/defectCodeFindForm';

let factorytodefectrelationdefectcode = angular.module( 'factorytodefectrelationdefectcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationdefectcode', {
                //"abstract": true,
                "url":      '/factorytodefectrelationdefectcode',
                "template": '<factorytodefectrelationdefectcode></factorytodefectrelationdefectcode>'
            } );
    } )
    .directive( 'factorytodefectrelationdefectcode', factoryToDefectRelationDefectCodeComponent )
    .factory( 'factoryToDefectRelationDefectCodeService', factoryToDefectRelationDefectCodeService.factory );
export default factorytodefectrelationdefectcode;