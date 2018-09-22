// LINT_TAG 51C68CAFECBC914D233A1D44159C9057BAFB4B30D15ADB2782896D8F1D9613E2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationQueryComponent from './factoryToDefectRelationQuery.component';
import factoryToDefectRelationQueryService from './factoryToDefectRelationQuery.svc';
import FactoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';

let factorytodefectrelationquery = angular.module( 'factorytodefectrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationquery', {
                //"abstract": true,
                "url":      '/factorytodefectrelationquery',
                "template": '<factorytodefectrelationquery></factorytodefectrelationquery>'
            } );
    } )
    .directive( 'factorytodefectrelationquery', factoryToDefectRelationQueryComponent )
    .factory( 'factoryToDefectRelationQueryService', factoryToDefectRelationQueryService.factory );
export default factorytodefectrelationquery;