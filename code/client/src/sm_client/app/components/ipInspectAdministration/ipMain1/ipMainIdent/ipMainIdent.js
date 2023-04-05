// LINT_TAG C5AFE255FBC02392FC0CDC814A62C8E16C357A8543FF54ED08B7EE145C0B2C02
'use strict';

import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMainIdentComponent from './ipMainIdent.component';
import ipMainIdentService from './ipMainIdent.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CommodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import ProductSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import workCenterFindModule from '../../../common/workCenterFind/workCenterFind';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import ProcessCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import supplierFindFormModule from '../../../common/supplierFindForm/supplierFindForm';
import fracasIdentifierFindFormModule from '../../../common/fracasIdentifierFindForm/fracasIdentifierFindForm';
import partCriticalityFindFormModule from '../../../common/partCriticalityFindForm/partCriticalityFindForm';
import OperationFindForm from '../../../common/operationFindForm/operationFindForm';

let IpMainIdent = angular.module( 'ipmainident', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    ProgramFindForm.name,
    LoginIdFindForm.name,
    'partnumberfindform',
    'commodityfindform',
    'partgroupfindform',
    'productgroupfindform',
    'productsubgroupfindform',
    'customerfindform',
    WorkOrderFindForm.name,
    'projectfindform',
    'contractfindform',
    infoDrilldownForm.name,
    'supplierfindform',
    'workcenterfind',
    fracasIdentifierFindFormModule.name,
    partCriticalityFindFormModule.name,
    'processcodefindform',
    'operationfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.ipmain.ipmainident', {
            "url":      '/ipmainident',
            "template": '<ipmainident></ipmainident>'
        });
    })
    .directive('ipmainident', ipMainIdentComponent)
    .factory('ipMainIdentService', ipMainIdentService.factory);

export default IpMainIdent;
