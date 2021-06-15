// LINT_TAG 88FEB229C7872468C43F513A7AA4025E047F6FD2A89246EBBC8E991C041EFE6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import riskManagementComponent from './riskManagement.component';
import riskManagementDomain from './riskManagement.domain';
import riskManagementService from './riskManagement.svc';
import rskList from './rskList/rskList';
import rskIdentification from './rskIdentification/rskIdentification';
import rskClosure from './rskClosure/rskClosure';
import rskProcessing from './rskProcessing/rskProcessing';
import rskSubscription from './rskSubscription/rskSubscription';
import rskApprovals from './rskApprovals/rskApprovals';
import rskTaskPlan from './rskTaskPlan/rskTaskPlan';
import rskActionHistory from './rskActionHistory/rskActionHistory';
import ReassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';
//import rskStatusPresentationModal from "./rskTaskPlan/rskStatusPresentationModal/rskStatusPresentationModal";

let riskManagement = angular.module('app.riskmanagement', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    rskList.name,
    rskIdentification.name,
    rskClosure.name,
    rskProcessing.name,
    'rsksubscription',
    ReassigneeFindForm.name,
    rskApprovals.name,
    rskTaskPlan.name,
    rskActionHistory.name
  //  rskStatusPresentationModal.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskmanagement', {
                "abstract": true,
                "url":      '/riskmanagement',
                "template": '<riskmanagement></riskmanagement>'
            });
    })
    .directive('riskmanagement', riskManagementComponent)
    .factory('riskManagementDomain', riskManagementDomain.factory)
    .factory('riskManagementService', riskManagementService.factory);
export default riskManagement;
