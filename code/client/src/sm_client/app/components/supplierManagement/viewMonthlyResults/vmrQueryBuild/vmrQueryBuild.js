'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import vmrQueryBuildComponent from './vmrQueryBuild.component';
import QueryBuildService from './vmrQueryBuild.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm.controller';
import surveyApprovalFindForm from '../../../common/surveyApprovalFindForm/surveyApprovalFindForm';

let vmrQueryBuild = angular.module('vmrquerybuild', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', 'supplierfindform', 
    surveyApprovalFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.viewmonthlyresults.vmrquerybuild', {
                url: '/vmrquerybuild',
                template: '<vmrquerybuild></vmrquerybuild>'
            });
    })
    .directive('vmrquerybuild', vmrQueryBuildComponent)
    .factory('vmrQueryBuildService', QueryBuildService.factory);
export default vmrQueryBuild;