'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import supplierGridViewComponent from './supplierGridView.component';
import SupplierGridViewService from './supplierGridView.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';

let supplierGridView = angular.module('suppliergridview', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.viewmonthlyresults.suppliergridview', {
                url: '/suppliergridview',
                template: '<suppliergridview></suppliergridview>'
            });
    })
.directive('suppliergridview', supplierGridViewComponent)
.factory('supplierGridViewService', SupplierGridViewService.factory);
export default supplierGridView;