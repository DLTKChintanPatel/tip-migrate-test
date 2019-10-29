// LINT_TAG C861F1826BBBDB46BEDE031849F7AD056A53C5BE89FA97B0955E00D5AAD1F3D1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsHistoryComponent from './caReportsHistory.component';
import caReportsHistoryService from './caReportsHistory.svc';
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
import WorkCenterFindForm from '../../../../common/workCenterFind/workCenterFind';
import ReassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let careportshistory = angular.module( 'careportshistory', [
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
            .state( 'app.careports.careportshistory', {
                //"abstract": true,
                "url":      '/careportshistory',
                "template": '<careportshistory></careportshistory>'
            } );
    } )
    .directive( 'careportshistory', caReportsHistoryComponent )
    .factory( 'caReportsHistoryService', caReportsHistoryService.factory );
export default careportshistory;
