// LINT_TAG 50AFFE16B5269472125A1C368A1484C947F447948F75BDBC0A2122A94AB97830
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsParetoComponent from './ncReportsPareto.component';
import ncReportsParetoService from './ncReportsPareto.svc';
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
import OperationFindForm from '../../../../common/operationFindForm/operationFindForm';
import WorkOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import WorkCenterFindForm from '../../../../common/workCenterFind/workCenterFind';
import ProcessCodeFindForm from '../../../../common/processCodeFindForm/processCodeFindForm';
import DefectCodeFindForm from '../../../../common/defectCodeFindForm/defectCodeFindForm';
import DefectLocationFindForm from '../../../../common/defectLocationFindForm/defectLocationFindForm';
import DispositionCodeFindForm from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';
import CauseCodeFindForm from '../../../../common/causeCodeFindForm/causeCodeFindForm';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import complaintCodeFindForm from '../../../../common/complaintCodeFindForm/complaintCodeFindForm';

let ncreportspareto = angular.module( 'ncreportspareto', [
    'ui.router',
    'ui.bootstrap',
    'loginidfindform',
    complaintCodeFindForm.name,
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name,
    CommodityFindForm.name, DepartmentFindForm.name, SupplierFindForm.name,
    CustomerFindForm.name, OperationFindForm.name, WorkOrderFindForm.name,
    WorkCenterFindForm.name, ProcessCodeFindForm.name, DefectCodeFindForm.name,
    DefectLocationFindForm.name, DispositionCodeFindForm.name, CauseCodeFindForm.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncreportspareto', {
                //"abstract": true,
                "url":      '/ncreportspareto',
                "template": '<ncreportspareto></ncreportspareto>'
            } );
    } )
    .directive( 'ncreportspareto', ncReportsParetoComponent )
    .factory( 'ncReportsParetoService', ncReportsParetoService.factory );
export default ncreportspareto;