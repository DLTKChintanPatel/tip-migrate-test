// LINT_TAG 9088E1EACBAB2145FE056D4C9DF0C16344C8AAE3F229C31CEA52761B863D0341
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import processToDefectRelationComponent from './processToDefectRelation.component.js';
import processToDefectRelationDomain from './processToDefectRelation.domain';
import processToDefectRelationService from './processToDefectRelation.svc';
import 'angular-ui-sortable';
import processToDefectRelationQuery from './processToDefectRelationQuery/processToDefectRelationQuery';
import processToDefectRelationList from './processToDefectRelationList/processToDefectRelationList';
import processToDefectRelationDefectCode from './processToDefectRelationDefectCode/processToDefectRelationDefectCode';



let processToDefectRelation = angular.module( 'app.processtodefectrelation', [
    'ui.router',
    'ui.bootstrap',
    processToDefectRelationList.name,
    processToDefectRelationQuery.name,
    processToDefectRelationDefectCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtodefectrelation', {
                "abstract": true,
                "url":      '/processtodefectrelation',
                "template": '<processtodefectrelation></processtodefectrelation>'
            } );
    } )
    .directive( 'processtodefectrelation', processToDefectRelationComponent )
    .factory( 'peocesstodefectrelationdomain', processToDefectRelationDomain.factory )
    .factory( 'processtodefectrelationservice', processToDefectRelationService.factory );
export default processToDefectRelation;