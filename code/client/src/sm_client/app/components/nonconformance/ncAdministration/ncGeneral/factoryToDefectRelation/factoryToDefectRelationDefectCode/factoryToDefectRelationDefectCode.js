// LINT_TAG D1E96C71BBC0E4F823685A90D9066E6FEF82C82C2C09886E9CA7277D8DE52FF8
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
    'ui.bootstrap',
    DefectCodeFindForm.name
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