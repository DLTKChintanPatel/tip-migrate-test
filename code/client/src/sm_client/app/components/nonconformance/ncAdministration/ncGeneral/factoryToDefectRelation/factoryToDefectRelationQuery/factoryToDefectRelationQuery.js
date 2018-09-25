// LINT_TAG 937DAB460A52BBE0FF3F91DFB36683D87828D1083F551397E84F27E3982FDE0D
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