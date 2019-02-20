// LINT_TAG 282AA4D8BBA0D25DE76ABE78A6F98394A2B58737E8BB6F92BF004BF34B018560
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
import programfindform from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import DepartmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';
import loginidfindform from '../../../../common/loginIdFindForm/loginIdFindForm';
import opendmcategoryFindForm  from '../../../../common/dmCategoryFindForm/dmCategoryFindForm';
import  ProductGroupFindForm  from '../../../../common/productGroupFindForm/productGroupFindForm';
import  ProductSubGroupFindForm  from '../../../../common/productSubGroupFindForm/productSubGroupFindForm';
import  openkeywordFindForm  from '../../../../common/keywordFindForm/keywordFindForm';
import  LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
let dmParentDocument = angular.module('dmparentdocument', [
    'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'customerfindform', 'supplierfindform', 'projectfindform', 'contractfindform', 'programfindform',
     ,FactoryFindForm.name, DepartmentFindForm.name, loginidfindform.name, opendmcategoryFindForm.name, openkeywordFindForm.name, ProductGroupFindForm.name, ProductSubGroupFindForm.name, LocationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {
                url: '/dmparentdocument',
                template: '<dmparentdocument></dmparentdocument>'
            });
    })
.directive('dmparentdocument', dmParentDocumentComponent)
.factory('dmParentDocumentService', dmParentDocumentService.factory);

export default dmParentDocument;