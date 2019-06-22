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