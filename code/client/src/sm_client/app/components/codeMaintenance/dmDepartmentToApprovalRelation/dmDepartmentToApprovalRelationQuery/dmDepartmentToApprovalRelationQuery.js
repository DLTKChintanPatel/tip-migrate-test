// LINT_TAG 5A4EB1E5FF0BE5C98AE1648E2B18B98AB758D01EDD876D3864877DF6EEAE986F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationQueryComponent from './dmDepartmentToApprovalRelationQuery.component';
import dmDepartmentToApprovalRelationQueryService from './dmDepartmentToApprovalRelationQuery.svc';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';

let dmdepartmenttoapprovalrelationquery = angular.module( 'dmdepartmenttoapprovalrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationquery', {
                //"abstract": true,
                "url":      '/dmdepartmenttoapprovalrelationquery',
                "template": '<dmdepartmenttoapprovalrelationquery></dmdepartmenttoapprovalrelationquery>'
            } );
    } )
    .directive( 'dmdepartmenttoapprovalrelationquery', dmDepartmentToApprovalRelationQueryComponent )
    .factory( 'dmDepartmentToApprovalRelationQueryService', dmDepartmentToApprovalRelationQueryService.factory );
export default dmdepartmenttoapprovalrelationquery;