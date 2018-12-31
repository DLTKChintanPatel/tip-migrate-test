'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import dmParentDocumentComponent from './dmParentDocument.component';
import dmParentDocumentService from './dmParentDocument.svc';
import PartNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../../common/customerFindForm/customerFindForm';
import SupplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import DepartmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';
import LoginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import opendmcategoryFindForm  from '../../../../common/dmCategoryFindForm/dmCategoryFindForm';
import  ProductGroupFindForm  from '../../../../common/productGroupFindForm/productGroupFindForm';
import  ProductSubGroupFindForm  from '../../../../common/productSubGroupFindForm/productSubGroupFindForm';
let dmParentDocument = angular.module('dmparentdocument', [
    'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'customerfindform', 'supplierfindform', 'projectfindform', 'contractfindform', 'programfindform',
     'locationfindform','factoryfindform', 'departmentfindform', 'loginidfindform', opendmcategoryFindForm.name, 'ProductGroupFindForm', 'ProductSubGroupFindForm'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmevaluation.dmparentdocument', {
                url: '/dmparentdocument',
                template: '<dmparentdocument></dmparentdocument>'
            });
    })
.directive('dmparentdocument', dmParentDocumentComponent)
.factory('dmParentDocumentService', dmParentDocumentService.factory);

export default dmParentDocument;