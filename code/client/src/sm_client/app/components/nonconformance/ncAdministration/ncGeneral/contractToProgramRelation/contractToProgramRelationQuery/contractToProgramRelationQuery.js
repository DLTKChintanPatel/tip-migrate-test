// LINT_TAG 11E6A9F225C0A0509529ECC90CA1DF0CAC0479CF8DD3C9DCD01CDF233E8019C7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationQueryComponent from './contractToProgramRelationQuery.component';
import contractToProgramRelationQueryService from './contractToProgramRelationQuery.svc';
import ContractFindForm from '../../../../../common/contractFindForm/contractFindForm';

let contracttoprogramrelationquery = angular.module( 'contracttoprogramrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation.contracttoprogramrelationquery', {
                //"abstract": true,
                "url":      '/contracttoprogramrelationquery',
                "template": '<contracttoprogramrelationquery></contracttoprogramrelationquery>'
            } );
    } )
    .directive( 'contracttoprogramrelationquery', contractToProgramRelationQueryComponent )
    .factory( 'contractToProgramRelationQueryService', contractToProgramRelationQueryService.factory );
export default contracttoprogramrelationquery;