// LINT_TAG C66D6BF314379E13F7E659336162F1A1B8BA32F417BA475552FA96DDB08FEE8B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsActionPendingComponent from './caReportsActionPending.component';
import caReportsActionPendingService from './caReportsActionPending.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';
import CommodityFindForm from '../../../../common/commodityFindForm/commodityFindForm';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import CustomerFindForm from '../../../../common/customerFindForm/customerFindForm';
import WorkCenterFindForm from '../../../../common/workCenterFind/workCenterFind';
import ReassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

let careportsactionpending = angular.module( 'careportsactionpending', [
    'ui.router',
    'ui.bootstrap',
    poNumberFindForm.name,
    SupplierFindForm.name,
    partNumberFindForm.name,
    CommodityFindForm.name,
    ReassigneeFindForm.name,
    FactoryFindForm.name,
    LocationFindForm.name,
    CustomerFindForm.name,
    ContractFindForm.name,
    ProjectFindForm.name,
    ProgramFindForm.name,
    WorkCenterFindForm.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.careports.careportsactionpending', {
                //"abstract": true,
                "url":      '/careportsactionpending',
                "template": '<careportsactionpending></careportsactionpending>'
            } );
    } )
    .directive( 'careportsactionpending', caReportsActionPendingComponent )
    .factory( 'caReportsActionPendingService', caReportsActionPendingService.factory );
export default careportsactionpending;
