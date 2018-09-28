// LINT_TAG C35D6879B4CF6649E173A38DF68376292817193843182C75C9532114F679A2A3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToProjectRelationComponent from './programToProjectRelation.component.js';
import programToProjectRelationDomain from './programToProjectRelation.domain';
import programToProjectRelationService from './programToProjectRelation.svc';
import 'angular-ui-sortable';
import programToProjectRelationQuery from './programToProjectRelationQuery/programToProjectRelationQuery';
import programToProjectRelationList from './programToProjectRelationList/programToProjectRelationList';
import programToProjectRelationProjectCode from './programToProjectRelationProjectCode/programToProjectRelationProjectCode';



let programToProjectRelation = angular.module( 'app.programtoprojectrelation', [
    'ui.router',
    'ui.bootstrap',
    programToProjectRelationList.name,
    programToProjectRelationQuery.name,
    programToProjectRelationProjectCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoprojectrelation', {
                "abstract": true,
                "url":      '/programtoprojectrelation',
                "template": '<programtoprojectrelation></programtoprojectrelation>'
            } );
    } )
    .directive( 'programtoprojectrelation', programToProjectRelationComponent )
    .factory( 'programtoprojectrelationdomain', programToProjectRelationDomain.factory )
    .factory( 'programtoprojectrelationservice', programToProjectRelationService.factory );
export default programToProjectRelation;