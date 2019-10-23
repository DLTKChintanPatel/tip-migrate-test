// LINT_TAG 6CDD1CA631524E843A721C16D0A6AC4065BA401FCC46D1797CE260316BFD98B

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsHistoryComponent from './ncReportsHistory.component';
import ncReportsHistoryService from './ncReportsHistory.svc';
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

let ncreportshistory = angular.module( 'ncreportshistory', [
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
            .state( 'app.ncreports.ncreportshistory', {
                //"abstract": true,
                "url":      '/ncreportshistory',
                "template": '<ncreportshistory></ncreportshistory>'
            } );
    } )
    .directive( 'ncreportshistory', ncReportsHistoryComponent )
    .factory( 'ncReportsHistoryService', ncReportsHistoryService.factory );
export default ncreportshistory;