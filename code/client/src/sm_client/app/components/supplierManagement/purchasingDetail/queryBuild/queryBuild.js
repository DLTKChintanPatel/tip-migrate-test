// LINT_TAG FE91917BA26BAA06631ED157DF1F62EDFC8DB40D3545211CB4C25A5F4BB6CE6E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import queryBuildComponent from './queryBuild.component';
import QueryBuildService from './queryBuild.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import commodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import partFamilyFindForm from '../../../common/partFamilyFindForm/partFamilyFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import partCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm';
import 'angular-ui-sortable';

let queryBuild = angular.module('querybuild', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent',
    partNumberFindForm.name,
    SupplierFindForm.name,
    commodityFindForm.name,
    partFamilyFindForm.name,
    partGroupFindForm.name,
    partCriticalityFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.purchasingdetail.querybuild', {
                url: '/querybuild',
                template: '<querybuild></querybuild>'
            });
    })
.directive('querybuild', queryBuildComponent)
.factory('queryBuildService', QueryBuildService.factory);
export default queryBuild;