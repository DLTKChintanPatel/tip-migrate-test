// LINT_TAG E530D4AA288FD448E0D0E6A41756D9D0D20C61A6CAA63E1C2EDF2A046A2CCBB4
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