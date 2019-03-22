// LINT_TAG D9F0B8F5AD5AE5EF7EE03A1CE58344916BB4288B74D2CE500CC2AEBEF621C7CE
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
import TipAdminUIDrawer from '../../../../common/adminUiDrawer/adminUiDrawer';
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
import  AuditFindForm from '../../../../common/auditFindForm/auditFindForm';
import  ReceiverFindForm from '../../../../common/receiverFindForm/receiverFindForm';
import  PoNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';
import  LinkedNcCreationPrompt from '../../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let dmParentDocument = angular.module('dmparentdocument', [
    'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'adminuidrawer', 'tipqauicomponent', 'customerfindform', 'supplierfindform', 'projectfindform', 'contractfindform', 'programfindform',
     ,FactoryFindForm.name, DepartmentFindForm.name, loginidfindform.name, opendmcategoryFindForm.name, openkeywordFindForm.name, ProductGroupFindForm.name, ProductSubGroupFindForm.name, LocationFindForm.name,
     AuditFindForm.name, ReceiverFindForm.name, PoNumberFindForm.name, LinkedNcCreationPrompt.name,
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