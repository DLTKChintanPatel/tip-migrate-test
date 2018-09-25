// LINT_TAG 6105A99FA1BE9697CF342E806E4A299AC06B2057266327011EB0AA074F60D9BB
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