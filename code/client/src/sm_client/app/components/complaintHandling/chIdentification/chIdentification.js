// LINT_TAG 74B925A07B338379AB11DF6F08C00A082B539A4B9C7F4C514BC19014CE539E49
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import chIdentificationService from './chIdentification.svc';
import chIdentificationComponent from './chIdentification.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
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
    'factoryfindform', 'productgroupfindform', ProductSubGroupFindForm.name, WorkCenterFindForm.name,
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