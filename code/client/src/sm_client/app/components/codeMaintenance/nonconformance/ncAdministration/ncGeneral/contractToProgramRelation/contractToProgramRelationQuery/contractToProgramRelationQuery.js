// LINT_TAG EB95B475BEFE80A9A80077E681BA1F1CA158FD77A3BF0478FD74A6A3C3590046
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