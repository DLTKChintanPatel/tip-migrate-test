// LINT_TAG B1D45E1C985065A6BD4D7E40C6459111EF3A58F4ED5F7A592670C11DA6568940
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