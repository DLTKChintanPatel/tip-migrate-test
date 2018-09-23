// LINT_TAG 236389E4D5F039CEF11A07FE618D91BABB6234B87C6C748928BE0F6EAE160189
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