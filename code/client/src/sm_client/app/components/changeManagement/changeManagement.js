// LINT_TAG 1E41559A01BD6CEA5F36C3BABAA3A9F6BFA04EFC6E13A4723A76C61D0C02A37D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import changeManagementComponent from './changeManagement.component';
import changeManagementDoamin from './changeManagement.domain';
import changeManagementService from './changeManagement.svc';
import changeManagementIdentification from './cmIdentification/cmIdentification';
import cmList from './cmList/cmList';
import cmActionHistory from './cmActionHistory/cmActionHistory';
import cmProcessing from './cmProcessing/cmProcessing';
import cmApprovals from './cmApprovals/cmApprovals';
import cmClosure from './cmClosure/cmClosure';
import dmNumberFindForm  from '../common/dmNumberFindForm/dmNumberFindForm';
import nonconformanceFindFormModule  from '../common/nonconformanceFindForm/nonconformanceFindForm';
import correctiveActionFindForm from '../common/correctiveActionFindForm/correctiveActionFindForm';
import complaintFindForm from '../common/complaintFindForm/complaintFindForm';
import changeManagementFindForm from '../common/changeManagementFindForm/changeManagementFindForm';
import reassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';
import cmNotificationTemplate from './cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate';
import cmTaskPlan from './cmTaskPlan/cmTaskPlan';
import cmSubscription from './cmSubscription/cmSubscription';

let changeManagement = angular.module('app.changemanagement', [
    'ui.router',
    'ui.bootstrap',
    cmSubscription.name,
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    dmNumberFindForm.name,
    nonconformanceFindFormModule.name,
    correctiveActionFindForm.name,
    complaintFindForm.name,
    changeManagementFindForm.name,
    reassigneeFindForm.name,
    changeManagementIdentification.name,
    cmList.name,
    cmActionHistory.name,
    cmProcessing.name,
    cmApprovals.name,
    cmNotificationTemplate.name,
    cmTaskPlan.name,
    cmClosure.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.changemanagement', {
                "abstract": true,
                "url":      '/changemanagement',
                "template": '<changemanagement></changemanagement>'
            });
    })
    .directive('changemanagement', changeManagementComponent)
    .factory('changeManagementDomain', changeManagementDoamin.factory)
    .factory('changeManagementService', changeManagementService.factory);
export default changeManagement;
