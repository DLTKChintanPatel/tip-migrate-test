// LINT_TAG 806CC8A0A1E2C1170C48A2C1B91B9585DACDCB7CB0B2A5301F9AF512B270D9D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import documentViewerQueryComponent from './documentViewerQuery.component';
import documentViewerQueryService from './documentViewerQuery.svc';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../common/contractFindForm/contractFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import DepartmentFindForm from '../../common/departmentFindForm/departmentFindForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import DMCategoryFindForm  from '../../common/dmCategoryFindForm/dmCategoryFindForm';
import DmTypeFindForm  from '../../common/dmTypeFindForm/dmTypeFindForm';
import openkeywordFindForm from '../../common/keywordFindForm/keywordFindForm';

let documentViewerQuery = angular.module('documentViewerQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform', 'customerfindform', 'supplierfindform', 'projectfindform', 'contractfindform', 'programfindform',
    'locationfindform', 'factoryfindform', 'departmentfindform', 'loginidfindform', DMCategoryFindForm.name, DmTypeFindForm.name, openkeywordFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentviewer.documentviewerquery', {
                "url":      '/documentviewerquery',
                "template": '<documentviewerquery></documentviewerquery>'
            });
    })
    .directive('documentviewerquery', documentViewerQueryComponent)
    .factory('documentViewerQueryService', documentViewerQueryService.factory);

export default documentViewerQuery;