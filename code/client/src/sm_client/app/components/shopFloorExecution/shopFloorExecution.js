// LINT_TAG 74432DA56F1CEBA66B70B5869549FC2020F281C17182EB31506A97075B1CB1D7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import shopFloorExecutionComponent from './shopFloorExecution.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
import sfeNonconformance from './sfeNonconformance/sfeNonconformance';
import sfeIpInspect from './sfeIpInspect/sfeIpInspect';
import sfeOrderStatus from './sfeOrderStatus/sfeOrderStatus';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import sfeTraceableConfiguration from './sfeTraceableConfiguration/sfeTraceableConfiguration';
import TwoPaneForm from '../common/twoPaneForm/twoPaneForm';
import zoommemoform from '../common/zoomMemoForm/zoomMemoForm';
import sfeClock from '../common/sfeClock/sfeClock';
import  assetNumberFindFormModule  from '../common/assetNumberFindForm/assetNumberFindForm';
import 'angular-ui-sortable';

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
    sfeNonconformance.name,
    sfeTransactions.name,
    sfeIpInspect.name,
    sfeOrderStatus.name,
    sfeTraceableConfiguration.name,
    assetNumberFindFormModule.name,
    'infodrilldownform',
    'twopaneform',
    'zoommemoform',
    'sfeclock'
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
    .factory( 'shopfloorexecutionservice', shopFloorExecutionService.factory );
export default shopFloorExecution;