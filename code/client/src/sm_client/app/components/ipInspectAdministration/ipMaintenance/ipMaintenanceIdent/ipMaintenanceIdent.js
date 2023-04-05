// LINT_TAG 3BB9CF91D448C653A97D605E215B329B8EF55BE27A541DF91E44C10E4B9B2680
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMaintenanceIdentComponent from './ipMaintenanceIdent.component';
import ipMaintenanceIdentService from './ipMaintenanceIdent.svc';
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
import WorkCenterFindForm from '../../../common/workCenterFind/workCenterFind';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import ProcessCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm';

let IpMaintenanceIdent = angular.module( 'ipmaintenanceident', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'programfindform', 'loginidfindform',
    'partnumberfindform', 'commodityfindform', 'partgroupfindform', 'productgroupfindform',
    'productsubgroupfindform', 'customerfindform', 'workorderfindform', WorkCenterFindForm.name,
    'projectfindform', 'contractfindform', infoDrilldownForm.name,'datasegmentfindform', ProcessCodeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipmaintenance.ipmaintenanceident', {
                "url":      '/ipmaintenanceident',
                "template": '<ipmaintenanceident></ipmaintenanceident>'
            } );
    } )
    .directive( 'ipmaintenanceident', ipMaintenanceIdentComponent )
    .factory( 'ipMaintenanceIdentService', ipMaintenanceIdentService.factory );

export default IpMaintenanceIdent;