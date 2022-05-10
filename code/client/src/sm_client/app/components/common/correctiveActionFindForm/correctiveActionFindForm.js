'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import correctiveActionFindFormComponent from './correctiveActionFindForm.component';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import PartCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import ProductGroupFindForm from '../../common/productGroupFindForm/productGroupFindForm';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let correctiveActionFindFormModule = angular.module('correctiveactionfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
    'partnumberfindform',
    'receiverfindform',
    'workorderfindform',
    'supplierfindform',
    'commodityfindform',
    'factoryfindform',
    'locationfindform',
    'customerfindform',
    'projectfindform',
    'programfindform',
    'partcriticalityfindform',
    'productgroupfindform'
])
.directive('tipcorrectiveactionfindform', correctiveActionFindFormComponent);

export default correctiveActionFindFormModule;