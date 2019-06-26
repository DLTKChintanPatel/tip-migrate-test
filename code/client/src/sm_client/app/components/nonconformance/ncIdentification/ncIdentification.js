// LINT_TAG F240D5C11D477F2008EAF5919883036057501B149ADFBFBE12745B45D00F856A
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncIdentificationService from './ncIdentification.svc';
import ncIdentificationComponent from './ncIdentification.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import AlternatePartFindForm from '../../common/alternatePartFindForm/alternatePartFindForm';
import ContractFindForm from '../../common/contractFindForm/contractFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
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
import WorkCenterFind from '../../common/workCenterFind/workCenterFind';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let ncIdentification = angular.module('ncIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'supplierfindform', 'partnumberfindform',
    'ponumberfindform', 'zoommemoform', 'customerfindform', 'receiverfindform', WorkOrderFindForm.name,
    'infodrilldownform', 'locationfindform', 'programfindform', 'operationfindform', 'alternatepartfindform',
    'factoryfindform', 'productgroupfindform', 'productsubgroupfindform', WorkCenterFind.name,
    'projectfindform', 'contractfindform', 'datasegmentfindform', 'twopaneform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncidentification', {
                "url":      '/ncidentification',
                "template": '<ncidentification></ncidentification>',
                "params":   {
                    "ncType":        null,   //Used on create of new NC
                    "ncsn":          null,
                    "stateToReturn": null
                },
            });
    })
    .directive('ncidentification', ncIdentificationComponent)
    .factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;