'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import supplierCommAdminComponent from './supplierCommAdmin.component';
import SupplierCommAdminService from './supplierCommAdmin.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import 'angular-ui-sortable';
import header from './header/header';


let supplierCommAdmin = angular.module('suppliercommadmin', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent',
    header.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.suppliercommadmin', {
                url: '/suppliercommadmin',
                abstract: true,
                template: '<suppliercommadmin></suppliercommadmin>'
            });
    })
.directive('suppliercommadmin', supplierCommAdminComponent)
.factory('supplierCommAdminService', SupplierCommAdminService.factory)
export default supplierCommAdmin;