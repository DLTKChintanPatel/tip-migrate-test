'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import supplierRecoveryComponent from './supplierRecovery.component';
import SupplierRecoveryService from './supplierRecovery.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import 'angular-ui-sortable';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let supplierRecovery = angular.module('supplierrecovery', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.supplierrecovery', {
                url: '/supplierrecovery',
                template: '<supplierrecovery></supplierrecovery>'
            });
    })
.directive('supplierrecovery', supplierRecoveryComponent)
.factory('supplierRecoveryService', SupplierRecoveryService.factory)
export default supplierRecovery;