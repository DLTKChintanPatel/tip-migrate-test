// LINT_TAG F3CAA8CA66D3CA890B1CEF4ED76552DD3765540F5E6D2D26B43AFEDFF12C1C3D

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsAgingComponent from './ncReportsAging.component';
import ncReportsAgingService from './ncReportsAging.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';
import CommodityFindForm from '../../../../common/commodityFindForm/commodityFindForm';
import ReceiverFindForm from '../../../../common/receiverFindForm/receiverFindForm';
import DepartmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import CustomerFindForm from '../../../../common/customerFindForm/customerFindForm';
import WorkOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import WorkCenterFindForm from '../../../../common/workCenterFind/workCenterFind';
import DefectLocationFindForm from '../../../../common/defectLocationFindForm/defectLocationFindForm';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let ncreportsaging = angular.module( 'ncreportsaging', [
    'ui.router',
    'ui.bootstrap',
    partNumberFindForm.name,
    CommodityFindForm.name,
    LocationFindForm.name,
    'loginidfindform',
    DepartmentFindForm.name,
    ReceiverFindForm.name,
    poNumberFindForm.name,
    SupplierFindForm.name,
    FactoryFindForm.name,
    CustomerFindForm.name,
    ContractFindForm.name,
    ProjectFindForm.name,
    ProgramFindForm.name,
    WorkOrderFindForm.name,
    WorkCenterFindForm.name,
    DefectLocationFindForm.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncreportsaging', {
                //"abstract": true,
                "url":      '/ncreportsaging',
                "template": '<ncreportsaging></ncreportsaging>'
            } );
    } )
    .directive( 'ncreportsaging', ncReportsAgingComponent )
    .factory( 'ncReportsAgingService', ncReportsAgingService.factory );
export default ncreportsaging;