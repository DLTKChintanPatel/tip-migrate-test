// LINT_TAG 319913AAD59F31599ABAED1C4F89E02D59EE136C51AB70E3467D6C700BE267D0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToLocationRelationQueryComponent from './contractToLocationRelationQuery.component';
import contractToLocationRelationQueryService from './contractToLocationRelationQuery.svc';
import ContractFindForm from '../../../../../common/contractFindForm/contractFindForm';

let contracttolocationrelationquery = angular.module( 'contracttolocationrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttolocationrelation.contracttolocationrelationquery', {
                //"abstract": true,
                "url":      '/contracttolocationrelationquery',
                "template": '<contracttolocationrelationquery></contracttolocationrelationquery>'
            } );
    } )
    .directive( 'contracttolocationrelationquery', contractToLocationRelationQueryComponent )
    .factory( 'contractToLocationRelationQueryService', contractToLocationRelationQueryService.factory );
export default contracttolocationrelationquery;