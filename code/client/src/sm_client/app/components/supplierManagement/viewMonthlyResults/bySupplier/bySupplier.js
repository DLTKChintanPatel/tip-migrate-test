'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import bySupplierComponent from './bySupplier.component';
import BySupplierService from './bySupplier.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';

let bySupplier = angular.module('bysupplier', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.viewmonthlyresults.bysupplier', {
                url: '/bysupplier',
                template: '<bysupplier></bysupplier>'
            });
    })
.directive('bysupplier', bySupplierComponent)
.factory('bySupplierService', BySupplierService.factory);
export default bySupplier;