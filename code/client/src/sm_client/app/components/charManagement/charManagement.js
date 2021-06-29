// LINT_TAG 23973BCD6AD363B1AA22901014D47A2C071AB2886554C43332217FDC198787E7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import charManagementComponent from './charManagement.component';
import 'angular-sanitize';
import charManagementService from './charManagement.svc';
import charManagementDomain from './charManagement.domain';
import charManagementQuery from './charManagementQuery/charManagementQuery';
import charManagementList from './charManagementList/charManagementList';
import charManagementFormView from './charManagementFormView/charManagementFormView';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';

import 'angular-ui-sortable';

let charManagement = angular.module('app.charmanagement', [
    'ui.router',
    'ui.bootstrap',
    charManagementQuery.name,
    charManagementList.name,
    charManagementFormView.name,
    tipAdminUIDrawer.name,
    PartNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement', {
                "abstract": true,
                "url":      '/charmanagement',
                "template": '<charmanagement></charmanagement>'
            });
    })
    .directive('charmanagement', charManagementComponent)
    .factory('charManagementDomain', charManagementDomain.factory)
    .factory('charManagementService', charManagementService.factory);
export default charManagement;
