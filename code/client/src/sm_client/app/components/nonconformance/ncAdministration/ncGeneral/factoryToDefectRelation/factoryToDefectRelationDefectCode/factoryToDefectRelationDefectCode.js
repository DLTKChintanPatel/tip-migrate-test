// LINT_TAG ADFF470660607C7739D97E6CFC6D2293DF92F06262A65E2B380046FCEB84C3FB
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