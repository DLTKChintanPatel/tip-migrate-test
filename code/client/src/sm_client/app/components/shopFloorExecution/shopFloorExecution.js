// LINT_TAG 7A48CF9AC14103E0DEB45EF5616411B07FF8DE3CB7124D50EEB890DA74D803CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import shopFloorExecutionComponent from './shopFloorExecution.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import shopFloorExecutionService from './shopFloorExecution.svc';
import sfeList from './sfeList/sfeList';
import sfeOperations from './sfeOperations/sfeOperations';
import sfeOperationNotes from './sfeOperationNotes/sfeOperationNotes';
import sfeInstructions from './sfeInstructions/sfeInstructions';
import sfeTestInspect from './sfeTestInspect/sfeTestInspect';
import shopFloorExecutionDomain from './shopFloorExecution.domain';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';
import itemMasterControlForm from '../common/itemMasterControlForm/itemMasterControlForm';
import sfeTransactions from './sfeTransactions/sfeTransactions';
// import sfeNonconformance from './sfeNonconformance/sfeNonconformance';
import sfeIpInspect from './sfeIpInspect/sfeIpInspect';
import sfeOrderStatus from './sfeOrderStatus/sfeOrderStatus';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import sfeTraceableConfiguration from './sfeTraceableConfiguration/sfeTraceableConfiguration';
import TwoPaneForm from '../common/twoPaneForm/twoPaneForm';
import zoommemoform from '../common/zoomMemoForm/zoomMemoForm';
import sfeClock from '../common/sfeClock/sfeClock';
import assetNumberFindFormModule  from '../common/assetNumberFindForm/assetNumberFindForm';
import spcPastResultDetailsStandalone from '../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.standalone';
import 'angular-ui-sortable';
import tipqaUi from '../common/tipqaui/tipqaUi';
import { NotificationService } from './../../common/notification/notification.svc';
import materialExpirationWarningMessagesModule from '../common/materialExpirationWarningMessages/materialExpirationWarningMessages';
import ncWorkflowHoldStatusPrompt from '../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt';
import riTraceSelect from '../common/riTraceSelect/riTraceSelect';
import reassigneeFindForm from '../common/reassigneeFindForm/reassigneeFindForm';

let shopFloorExecution = angular.module( 'app.shopfloorexecution', [
    'ui.router',
    'ui.bootstrap',
    sfeList.name,
    sfeOperations.name,
    sfeOperationNotes.name,
    sfeInstructions.name,
    sfeTestInspect.name,
    'workorderfindform',
    'partnumberfindform',
    'operationfindform',
    itemMasterControlForm.name,
    // sfeNonconformance.name,
    sfeTransactions.name,
    sfeIpInspect.name,
    sfeOrderStatus.name,
    sfeTraceableConfiguration.name,
    assetNumberFindFormModule.name,
    'infodrilldownform',
    'twopaneform',
    'zoommemoform',
    'sfeclock',
    spcPastResultDetailsStandalone.name,
    tipqaUi.name,
    materialExpirationWarningMessagesModule.name,
    ncWorkflowHoldStatusPrompt.name,
    riTraceSelect.name,
    reassigneeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution', {
                // abstract: true,
                "url":      '/shopfloorexecution',
                "template": '<shopfloorexecution></shopfloorexecution>'
            } );
    } )
    .directive( 'shopfloorexecution', shopFloorExecutionComponent )
    .factory( 'shopfloorexecutiondomain', shopFloorExecutionDomain.factory )
    .factory( 'shopfloorexecutionservice', shopFloorExecutionService.factory )
    .factory('notificationService', NotificationService.factory);
export default shopFloorExecution;
