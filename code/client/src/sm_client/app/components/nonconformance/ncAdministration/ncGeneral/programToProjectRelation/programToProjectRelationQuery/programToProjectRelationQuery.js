// LINT_TAG BD26260436E87A03999A11AD344DD10447C42CE46D3BCC510A5D8CF381EF7676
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