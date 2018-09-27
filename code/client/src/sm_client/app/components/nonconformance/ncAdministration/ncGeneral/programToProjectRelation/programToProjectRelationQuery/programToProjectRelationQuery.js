// LINT_TAG 1E5EA485F42A1635B21CA77B026068384758205FA9ABEA4C03C84CF3B04D6AC6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToProjectRelationQueryComponent from './programToProjectRelationQuery.component';
import programToProjectRelationQueryService from './programToProjectRelationQuery.svc';
import ProgramFindForm from '../../../../../common/programFindForm/programFindForm';

let programtoprojectrelationquery = angular.module( 'programtoprojectrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoprojectrelation.programtoprojectrelationquery', {
                //"abstract": true,
                "url":      '/programtoprojectrelationquery',
                "template": '<programtoprojectrelationquery></programtoprojectrelationquery>'
            } );
    } )
    .directive( 'programtoprojectrelationquery', programToProjectRelationQueryComponent )
    .factory( 'programToProjectRelationQueryService', programToProjectRelationQueryService.factory );
export default programtoprojectrelationquery;