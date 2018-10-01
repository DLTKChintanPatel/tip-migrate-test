// LINT_TAG 91E916CD2CC25F5E8866E60022CCF8C7121CB3A6C7E3541B28BC7F5FB24C6CD5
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