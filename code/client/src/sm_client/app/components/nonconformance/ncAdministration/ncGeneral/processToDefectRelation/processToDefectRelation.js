// LINT_TAG C1D55F8D37CEDC36568696F02048EE8379C45789180ADC752217449571A4874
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