// LINT_TAG 2A9A1245D8814E3154B33858D7EB44C24BEBCAD3E89DE1195942D20625ABB483
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import chIdentificationService from './chIdentification.svc';
import chIdentificationComponent from './chIdentification.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import AlternatePartFindForm from '../../common/alternatePartFindForm/alternatePartFindForm';
import ContractFindForm from '../../common/contractFindForm/contractFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
// import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import OperationFindForm from '../../common/operationFindForm/operationFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../common/poNumberFindForm/poNumberFindForm';
import ProductGroupFindForm from '../../common/productGroupFindForm/productGroupFindForm';
import ProductSubGroupFindForm from '../../common/productSubGroupFindForm/productSubGroupFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import RecieverFindForm from '../../common/receiverFindForm/receiverFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import TwoPaneForm from '../../common/twoPaneForm/twoPaneForm';
import WorkCenterFindForm from '../../common/workCenterFind/workCenterFind';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let chIdentification = angular.module('chIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'supplierfindform', 'partnumberfindform',
    'ponumberfindform', 'zoommemoform', 'customerfindform', 'receiverfindform', 'workorderfindform',
    // 'infodrilldownform',
    'locationfindform', 'programfindform', 'operationfindform', 'alternatepartfindform',
    'factoryfindform', 'productgroupfindform', 'productsubgroupfindform', WorkCenterFindForm.name,
    'projectfindform', 'contractfindform', 'datasegmentfindform', 'twopaneform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chidentification', {
                "url":      '/chidentification',
                "template": '<chidentification></chidentification>',
                "params":   {
                    "chType":        null,   //Used on create of new CH
                    "chsn":          null,
                    "stateToReturn": null,
                    "goToApprovals": false
                },
            });
    })
    .directive('chidentification', chIdentificationComponent)
    .factory('chIdentificationService', chIdentificationService.factory);

export default chIdentification;