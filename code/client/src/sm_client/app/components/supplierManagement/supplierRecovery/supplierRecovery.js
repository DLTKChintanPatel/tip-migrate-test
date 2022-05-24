// LINT_TAG 212F9058A65BF66C770C9283EAB44BA4051B399D7D3D3FEF4B905CB8A5BC98D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierRecoveryComponent from './supplierRecovery.component';
import SupplierRecoveryService from './supplierRecovery.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import supplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import correctiveActionFindForm from '../../common/correctiveActionFindForm/correctiveActionFindForm';

let supplierRecovery = angular.module('supplierrecovery', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', 'infodrilldownform',
    supplierFindForm.name, correctiveActionFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.supplierrecovery', {
                "url":      '/supplierrecovery',
                "template": '<supplierrecovery></supplierrecovery>'
            });
    })
    .directive('supplierrecovery', supplierRecoveryComponent)
    .factory('supplierRecoveryService', SupplierRecoveryService.factory);
export default supplierRecovery;