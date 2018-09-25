// LINT_TAG DBB968110387EAA1B39FA18DC4A98613476A95AAAB0537051EFC03AC6D9DD123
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