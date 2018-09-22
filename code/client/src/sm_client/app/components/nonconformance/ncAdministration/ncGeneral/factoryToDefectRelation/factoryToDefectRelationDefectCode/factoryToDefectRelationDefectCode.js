// LINT_TAG 1C438F0B1DBC47448D5163356B78AE7552365B9886A9E69B3B1F84B7369B0CCD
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