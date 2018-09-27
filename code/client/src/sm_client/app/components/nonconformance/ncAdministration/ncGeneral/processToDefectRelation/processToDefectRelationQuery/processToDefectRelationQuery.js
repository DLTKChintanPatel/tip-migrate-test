// LINT_TAG B7652A684D1B04D87B4F351E0F86040F3A27574531E347E6732527595C7C078
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import processToDefectRelationQueryComponent from './processToDefectRelationQuery.component';
import processToDefectRelationQueryService from './processToDefectRelationQuery.svc';
import ContractFindForm from '../../../../../common/processCodeFindForm/processCodeFindForm';

let processtodefectrelationquery = angular.module( 'processtodefectrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtodefectrelation.processtodefectrelationquery', {
                //"abstract": true,
                "url":      '/processtodefectrelationquery',
                "template": '<processtodefectrelationquery></processtodefectrelationquery>'
            } );
    } )
    .directive( 'processtodefectrelationquery', processToDefectRelationQueryComponent )
    .factory( 'processToDefectRelationQueryService', processToDefectRelationQueryService.factory );
export default processtodefectrelationquery;