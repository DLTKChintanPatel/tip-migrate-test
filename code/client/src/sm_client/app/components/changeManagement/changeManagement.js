// LINT_TAG EEA1204D9DFA408BC66991CDC0366AFDB358062BF7ADA1695A327BBBC9B697DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import changeManagementComponent from './changeManagement.component';
import changeManagementDoamin from './changeManagement.domain';
import changeManagementService from './changeManagement.svc';
import changeManagementIdentification from './cmIdentification/cmIdentification';
import cmList from './cmList/cmList';
import cmActionHistory from './cmActionHistory/cmActionHistory';
import cmProcessing from './cmProcessing/cmProcessing';
import cmApprovals from './cmApprovals/cmApprovals';
import dmNumberFindForm  from '../common/dmNumberFindForm/dmNumberFindForm';
import nonconformanceFindFormModule  from '../common/nonconformanceFindForm/nonconformanceFindForm';
import correctiveActionFindForm from '../common/correctiveActionFindForm/correctiveActionFindForm';
import complaintFindForm from '../common/complaintFindForm/complaintFindForm';
import changeManagementFindForm from '../common/changeManagementFindForm/changeManagementFindForm';
import reassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';
import cmNotificationTemplate from './cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate';
import cmTaskPlan from './cmTaskPlan/cmTaskPlan';
import cmSubscription from './cmSubscription/cmSubscription';
import cmEscalation from './cmAdministration/cmGeneral/cmEscalation/cmEscalation';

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
    cmEscalation.name,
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
