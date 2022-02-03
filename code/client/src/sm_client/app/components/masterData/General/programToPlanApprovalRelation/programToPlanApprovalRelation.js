// LINT_TAG B5C7234D85F8948B1FCAE4090663D18EEDE8DF03FC7B48560DDE18FB5294921E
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
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import programFindForm from '../../../common/programFindForm/programFindForm';

let programToPlanApprovalRelation = angular.module( 'app.programtoplanapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    programToPlanApprovalRelationQuery.name,
    programToPlanApprovalRelationList.name,
    programToPlanApprovalRelationFormView.name,
    messageDialogboxService.name,
    loginIdFindForm.name,
    programFindForm.name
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