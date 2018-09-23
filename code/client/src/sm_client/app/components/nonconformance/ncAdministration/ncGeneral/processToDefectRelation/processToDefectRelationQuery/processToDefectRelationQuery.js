// LINT_TAG C8F997F3A915BFF443232A31A3255E849491125B58714E55A26A353FCEDA7EB0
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