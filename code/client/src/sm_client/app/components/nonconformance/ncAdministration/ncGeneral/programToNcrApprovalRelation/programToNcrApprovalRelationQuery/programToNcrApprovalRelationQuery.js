// LINT_TAG 5A4EB1E5FF0BE5C98AE1648E2B18B98AB758D01EDD876D3864877DF6EEAE986F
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