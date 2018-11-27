// LINT_TAG 38F69700D3B69372CBD35515BE972196167AE294AA680B984758279AE1AE700A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsParetoComponent from './caReportsPareto.component';
import caReportsParetoService from './caReportsPareto.svc';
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
import WorkCenterFindForm from '../../../../common/workCenterFindForm/workCenterFindForm';
import ReassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let careportspareto = angular.module( 'careportspareto', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name,
    CommodityFindForm.name, DepartmentFindForm.name, SupplierFindForm.name,
    CustomerFindForm.name, WorkCenterFindForm.name, ReassigneeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.careports.careportspareto', {
                //"abstract": true,
                "url":      '/careportspareto',
                "template": '<careportspareto></careportspareto>'
            } );
    } )
    .directive( 'careportspareto', caReportsParetoComponent )
    .factory( 'caReportsParetoService', caReportsParetoService.factory );
export default careportspareto;
