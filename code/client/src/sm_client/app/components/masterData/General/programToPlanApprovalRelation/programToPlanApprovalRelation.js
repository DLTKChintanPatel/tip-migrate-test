// LINT_TAG 3598E47BE95144A7C872C0646F7DAAF2C96FDFBC7FA5C776BC506BDB8908E8B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import programToPlanApprovalRelationComponent from './programToPlanApprovalRelation.component.js';
import programToPlanApprovalRelationDomain from './programToPlanApprovalRelation.domain';
import programToPlanApprovalRelationService from './programToPlanApprovalRelation.svc';
import programToPlanApprovalRelationQuery from './programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery';
import programToPlanApprovalRelationList from './programToPlanApprovalRelationList/programToPlanApprovalRelationList';
import programToPlanApprovalRelationFormView from './programToPlanApprovalRelationFormView/programToPlanApprovalRelationFormView';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let programToPlanApprovalRelation = angular.module( 'app.programtoplanapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    programToPlanApprovalRelationQuery.name,
    programToPlanApprovalRelationList.name,
    programToPlanApprovalRelationFormView.name,
    messageDialogboxService.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoplanapprovalrelation', {
                "abstract": true,
                "url":      '/programtoplanapprovalrelation',
                "template": '<programtoplanapprovalrelation></programtoplanapprovalrelation>'
            } );
    } )
    .directive( 'programtoplanapprovalrelation', programToPlanApprovalRelationComponent )
    .factory( 'programToPlanApprovalRelationDomain', programToPlanApprovalRelationDomain.factory )
    .factory( 'programToPlanApprovalRelationService', programToPlanApprovalRelationService.factory );
export default programToPlanApprovalRelation;