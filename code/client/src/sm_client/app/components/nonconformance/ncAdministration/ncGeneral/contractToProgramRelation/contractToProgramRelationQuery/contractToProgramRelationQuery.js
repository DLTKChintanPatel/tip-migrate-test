// LINT_TAG B3E52CBCBC054EA64C481D3C74ADA63B262A7308FE87BD31A76C18852AA87EC6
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