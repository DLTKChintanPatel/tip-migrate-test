// LINT_TAG CB4B0C54FCAF60B15BDF925744ECECD93542151956E6FEF39939B52C611434DD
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
import riSpecificCriteriaDetails from '../riAdministration/riSpecificCritreria/riSpecificCriteriaDetails/riSpecificCriteriaDetails';

import 'angular-ui-sortable';

let charManagement = angular.module('app.charmanagement', [
    'ui.router',
    'ui.bootstrap',
    charManagementQuery.name,
    charManagementList.name,
    charManagementFormView.name,
    tipAdminUIDrawer.name,
    PartNumberFindForm.name,
    riSpecificCriteriaDetails.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement', {
                "abstract": true,
                "url":      '/charmanagement',
                "template": '<charmanagement></charmanagement>',
                "params":   {
                    "accessType": null
                }
            });
    })
    .directive('charmanagement', charManagementComponent)
    .factory('charManagementDomain', charManagementDomain.factory)
    .factory('charManagementService', charManagementService.factory);
export default charManagement;
