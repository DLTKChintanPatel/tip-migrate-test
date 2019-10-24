// LINT_TAG 8A0732A36AA63118B56AB43B63FCC34B0315B2495D72A051796DE282344041D5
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
