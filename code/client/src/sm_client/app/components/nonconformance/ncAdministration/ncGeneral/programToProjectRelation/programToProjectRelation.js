// LINT_TAG 38682F27ED1D07077CE3CF648B5D9E618843E6090C02B7DA925E9619B974230C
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