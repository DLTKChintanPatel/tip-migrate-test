// LINT_TAG C0FD28056430F9B703234980DE6F0082896153179BDFE5953F72197E5B60B29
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