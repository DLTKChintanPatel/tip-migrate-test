'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import viewMonthlyResultsComponent from './viewMonthlyResults.component';
import ViewMonthlyResultsService from './viewMonthlyResults.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';
import vmrQueryBuild from './vmrQueryBuild/vmrQueryBuild';
import supplierGridView from './supplierGridView/supplierGridView';
import bySupplier from './bySupplier/bySupplier';
import byPartNumber from './byPartNumber/byPartNumber';
import byCommodityCode from './byCommodityCode/byCommodityCode';


let viewMonthlyResults = angular.module('viewmonthlyresults', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent',
    bySupplier.name,
    byPartNumber.name,
    supplierGridView.name,
    byCommodityCode.name,
    vmrQueryBuild.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.viewmonthlyresults', {
                url: '/viewmonthlyresults',
                abstract: true,
                template: '<viewmonthlyresults></viewmonthlyresults>'
            });
    })
.directive('viewmonthlyresults', viewMonthlyResultsComponent)
.factory('viewMonthlyResultsService', ViewMonthlyResultsService.factory)
export default viewMonthlyResults;