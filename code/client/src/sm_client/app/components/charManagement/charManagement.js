// LINT_TAG 18CE7C5C8699F03FA9BCF985A5BFC524C17B5D217947C0C9796116F91C9EDDBC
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
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import riSpecificCriteriaDetails from '../riAdministration/riSpecificCritreria/riSpecificCriteriaDetails/riSpecificCriteriaDetails';
// import { SpecificCriteriaFormViewModule } from '../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.module';

import 'angular-ui-sortable';

let charManagement = angular.module('app.charmanagement', [
    'ui.router',
    'ui.bootstrap',
    charManagementQuery.name,
    charManagementList.name,
    charManagementFormView.name,
    tipAdminUIDrawer.name,
    PartNumberFindForm.name,
    riSpecificCriteriaDetails.name,
    // SpecificCriteriaFormViewModule.name, // Need to import SpecificCriteriaFormViewModule after migration
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement', {
                "abstract": true,
                "url":      '/charmanagement',
                "template": '<charmanagement></charmanagement>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('charmanagement', charManagementComponent)
    .factory('charManagementDomain', charManagementDomain.factory)
    .factory('charManagementService', charManagementService.factory);
export default charManagement;
