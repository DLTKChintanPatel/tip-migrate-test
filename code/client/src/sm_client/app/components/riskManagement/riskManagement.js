// LINT_TAG 1BD3C8517BB4DED2687489B0EFE0D546753F4E17992A6B207AC26F6F55491D3A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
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
    rskSubscription.name,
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
