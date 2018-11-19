// LINT_TAG 14C5B0FEADD146857E7611D006D792D4C7F4448503070E7918D126E1A6A056B2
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

let careportspareto = angular.module( 'careportspareto', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name, ProgramFindForm.name,
    FactoryFindForm.name, ProjectFindForm.name, ContractFindForm.name,
    CommodityFindForm.name, DepartmentFindForm.name, SupplierFindForm.name,
    CustomerFindForm.name, WorkCenterFindForm.name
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
