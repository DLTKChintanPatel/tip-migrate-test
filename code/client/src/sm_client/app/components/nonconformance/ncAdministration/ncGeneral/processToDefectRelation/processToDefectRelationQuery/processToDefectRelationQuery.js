// LINT_TAG E2967E8E8EDC0088D1ED7DD552D9D0175064C86A704CEAEB4B9F6519E5FF2AF2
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