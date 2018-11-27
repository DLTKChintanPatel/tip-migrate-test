// LINT_TAG 71B5664AEC83D31DD22F5FF7D7F41DA9044C44B398CE92CA371D82122B00F9E6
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