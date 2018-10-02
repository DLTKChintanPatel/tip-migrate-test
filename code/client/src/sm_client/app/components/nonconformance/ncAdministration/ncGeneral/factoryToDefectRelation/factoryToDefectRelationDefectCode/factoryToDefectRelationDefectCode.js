// LINT_TAG 6E1D482C6CEE5184B894F1D33254CB651AC402D6F74D706E87F33662C80854A9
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