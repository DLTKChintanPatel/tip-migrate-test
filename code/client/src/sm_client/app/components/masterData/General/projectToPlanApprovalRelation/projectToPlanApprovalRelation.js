// LINT_TAG EF8CA5E80833F9DA97F0F20AB5B949ACB528AE90FA1A185DFC537F5C56F06D71
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';
import projectToPlanApprovalRelationComponent from './projectToPlanApprovalRelation.component';
import ProjectToPlanApprovalRelationDomain from './projectToPlanApprovalRelation.domain';
import ProjectToPlanApprovalRelationService from './projectToPlanApprovalRelation.svc';

import projectToPlanApprovalRelationQuery from './projectToPlanApprovalRelationQuery/projectToPlanApprovalRelationQuery';
import projectToPlanApprovalRelationList from './projectToPlanApprovalRelationList/projectToPlanApprovalRelationList';
import projectToPlanApprovalRelationFormView from './projectToPlanApprovalRelationFormView/projectToPlanApprovalRelationFormView';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import projectFindForm from '../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../common/contractFindForm/contractFindForm';

let projectToPlanApprovalRelation = angular.module('app.projecttoplanapprovalrelation', [
    'ui.router',
    'ui.bootstrap',
    messageDialogboxService.name,
    projectToPlanApprovalRelationQuery.name,
    projectToPlanApprovalRelationList.name,
    projectToPlanApprovalRelationFormView.name,
    loginIdFindForm.name,
    projectFindForm.name,
    contractFindForm.name

])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.projecttoplanapprovalrelation', {
            "abstract": true,
            "url":      '/projecttoplanapprovalrelation',
            "template": '<projecttoplanapprovalrelation></projecttoplanapprovalrelation>'
        } );
    })
    .directive('projecttoplanapprovalrelation', projectToPlanApprovalRelationComponent)
    .factory('projectToPlanApprovalRelationDomain', ProjectToPlanApprovalRelationDomain.factory)
    .factory('projectToPlanApprovalRelationService', ProjectToPlanApprovalRelationService.factory);

export default projectToPlanApprovalRelation;