// LINT_TAG 57F892FF1A5B79093134A1DFA02B921A34EE02B87B119ACDB12E74B0A27B0F73
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caResponsePendingComponent from './caResponsePending.component';
import caResponsePendingService from './caResponsePending.svc';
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

let caresponsepending = angular.module( 'caresponsepending', [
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
            .state( 'app.careports.caresponsepending', {
                //"abstract": true,
                "url":      '/caresponsepending',
                "template": '<caresponsepending></caresponsepending>'
            } );
    } )
    .directive( 'caresponsepending', caResponsePendingComponent )
    .factory( 'caResponsePendingService', caResponsePendingService.factory );
export default caresponsepending;
