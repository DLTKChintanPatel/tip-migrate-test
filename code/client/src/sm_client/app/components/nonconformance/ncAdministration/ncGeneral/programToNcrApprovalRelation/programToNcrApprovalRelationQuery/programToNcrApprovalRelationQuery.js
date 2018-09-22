// LINT_TAG CCA3544F137AC67A6AD42B55D306BC297720C3158E699F5C8ABE6776C46DAAFF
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