// LINT_TAG A2B5BD5188AC516C01CF62063F875928C1DC3D18E749A4360CA53CC45A806B9C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ncIdentificationService from '../../../nonconformance/ncIdentification/ncIdentification.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncIdentification/ncIdentification.controller';
import template from '../../../nonconformance/ncIdentification/ncIdentification.html-modified.js';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import AlternatePartFindForm from '../../../common/alternatePartFindForm/alternatePartFindForm';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import FactoryFindForm from '../../../common/factoryFindForm/factoryFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LocationFindForm from '../../../common/locationFindForm/locationFindForm';
import OperationFindForm from '../../../common/operationFindForm/operationFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import ProductSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import RecieverFindForm from '../../../common/receiverFindForm/receiverFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import WorkCenterFindForm from '../../../common/workCenterFind/workCenterFind';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';

let ncIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ncIdentification = angular.module('sfeNcIdentification',  [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'supplierfindform', 'partnumberfindform',
    'ponumberfindform', 'zoommemoform', 'customerfindform', 'receiverfindform', 'workorderfindform',
    'infodrilldownform', 'locationfindform', 'programfindform', 'operationfindform', 'alternatepartfindform',
    'factoryfindform', 'productgroupfindform', 'productsubgroupfindform', WorkCenterFindForm.name,
    'projectfindform', 'contractfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencidentification', {
                "url":      '/sfencidentification',
                "template": '<sfencidentification></sfencidentification>',
                "params":   {
                    "ncType":               null,   //Used on create of new NC
                    "ncsn":                 null,
                    "ncData":               null,
                    "stateToReturn":        null,
                    "fromModule":           null,
                    "ncDataInfo":           null,
                    "isCreateFromOtherMod": false
                    // ncCreateObj : null, /*This parameter is used to pass the current state of the ncCreate controller.
                    // The original intent was to save the current state of ncCreate screen across multiple screens within the create workflow. */
                    // nonconformanceListDto: null,      /*This parameter is intended to be used to pull or create a new Nonconformance.*/
                    // ncSerial: [],
                    // fromStateData: null,    //Stores the state of IP Criteria Select for multiple generation of NC from IP looping.
                    // fromState: null,
                },
            });
    })
    .directive('sfencidentification', ncIdentificationComponent)
    .factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;

