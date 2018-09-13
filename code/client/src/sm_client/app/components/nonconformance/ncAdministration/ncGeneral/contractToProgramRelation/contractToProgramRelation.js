// LINT_TAG EB75CCF31911A70FB196C90B591AC78ED03ADDD9DA708817445B616FECC8693C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationComponent from './contractToProgramRelation.component.js';
import contractToProgramRelationDomain from './contractToProgramRelation.domain.js';
import contractToProgramRelationService from './contractToProgramRelation.svc';
import 'angular-ui-sortable';
import contractToProgramRelationQuery from './contractToProgramRelationQuery/contractToProgramRelationQuery.js';
import contractToProgramRelationList from './contractToProgramRelationList/contractToProgramRelationList.js';
import contractToProgramRelationProgramCode from './contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.js';



let contractToProgramRelation = angular.module( 'app.contracttoprogramrelation', [
    'ui.router',
    'ui.bootstrap',
    contractToProgramRelationList.name,
    contractToProgramRelationQuery.name,
    contractToProgramRelationProgramCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation', {
                "abstract": true,
                "url":      '/contracttoprogramrelation',
                "template": '<contracttoprogramrelation></contracttoprogramrelation>'
            } );
    } )
    .directive( 'contracttoprogramrelation', contractToProgramRelationComponent )
    .factory( 'contracttoprogramrelationdomain', contractToProgramRelationDomain.factory )
    .factory( 'contracttoprogramrelationservice', contractToProgramRelationService.factory );
export default contractToProgramRelation;