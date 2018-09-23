// LINT_TAG 493E28236F7D630F2DD95420FDA116A2D9078DD48070D7591C3A282373CADBCF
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