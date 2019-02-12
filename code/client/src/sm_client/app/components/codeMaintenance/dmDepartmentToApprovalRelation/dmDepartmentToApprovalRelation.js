// LINT_TAG 27DF2BF9B8FE833F8B45E091E9F4574F53288C5996A0FA84D0454D15234DF81E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmDepartmentToApprovalRelationComponent from './dmDepartmentToApprovalRelation.component.js';
import dmDepartmentToApprovalRelationDomain from './dmDepartmentToApprovalRelation.domain';
import dmDepartmentToApprovalRelationService from './dmDepartmentToApprovalRelation.svc';
import 'angular-ui-sortable';
import grid from '../../grid/grid';
import dmDepartmentToApprovalRelationQuery from './dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery';
import dmDepartmentToApprovalRelationList from './dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList';
import dmDepartmentToApprovalRelationFormView from './dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let dmDepartmentToApprovalRelation = angular.module('app.dmdepartmenttoapprovalrelation', [
        'ui.router',
        'ui.bootstrap',
        dmDepartmentToApprovalRelationList.name,
        dmDepartmentToApprovalRelationQuery.name,
        dmDepartmentToApprovalRelationFormView.name,
        messageDialogBox.name,
        grid.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmdepartmenttoapprovalrelation', {
                "abstract": true,
                "url": '/dmdepartmenttoapprovalrelation',
                "template": '<dmdepartmenttoapprovalrelation></dmdepartmenttoapprovalrelation>'
            });
    })
    .directive('dmdepartmenttoapprovalrelation', dmDepartmentToApprovalRelationComponent)
    .factory('dmDepartmentToApprovalRelationDomain', dmDepartmentToApprovalRelationDomain.factory)
    .factory('dmDepartmentToApprovalRelationService', dmDepartmentToApprovalRelationService.factory);
export default dmDepartmentToApprovalRelation;
