// LINT_TAG 2470F31A6251CBFB762138838C7F7EC18E2014B29618D4D34EDDF7D2E7C7D340
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNcrApprovalRelationQueryComponent from './programToNcrApprovalRelationQuery.component';
import programToNcrApprovalRelationQueryService from './programToNcrApprovalRelationQuery.svc';
import ProgramFindForm from '../../../../../common/programFindForm/programFindForm';

let programtoncrapprovalrelationquery = angular.module( 'programtoncrapprovalrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoncrapprovalrelation.programtoncrapprovalrelationquery', {
                //"abstract": true,
                "url":      '/programtoncrapprovalrelationquery',
                "template": '<programtoncrapprovalrelationquery></programtoncrapprovalrelationquery>'
            } );
    } )
    .directive( 'programtoncrapprovalrelationquery', programToNcrApprovalRelationQueryComponent )
    .factory( 'programToNcrApprovalRelationQueryService', programToNcrApprovalRelationQueryService.factory );
export default programtoncrapprovalrelationquery;