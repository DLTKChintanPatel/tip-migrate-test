// LINT_TAG 24CF93122BEC1E33B3808335ABB97CF2F489D6BA794528A0232A3A7152160C75
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caCodeFindFormComponent from './caCodeFindForm.component';
import PartNumberFindForm from '../partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../receiverFindForm/receiverFindForm';
import WorkOrderFindForm from '../workOrderFindForm/workOrderFindForm';
import SupplierFindForm from '../supplierFindForm/supplierFindForm';
import CommodityFindForm from '../commodityFindForm/commodityFindForm';
import FactoryFindForm from '../factoryFindForm/factoryFindForm';
import LocationFindForm from '../locationFindForm/locationFindForm';
import CustomerFindForm from '../customerFindForm/customerFindForm';
import ProjectFindForm from '../projectFindForm/projectFindForm';
import ProgramFindForm from '../programFindForm/programFindForm';
import PartCriticalityFindForm from '../partCriticalityFindForm/partCriticalityFindForm';
import ProductGroupFindForm from '../productGroupFindForm/productGroupFindForm';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let caCodeFindFormModule = angular.module('cacodefindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcacodefindform', caCodeFindFormComponent);

export default caCodeFindFormModule;
