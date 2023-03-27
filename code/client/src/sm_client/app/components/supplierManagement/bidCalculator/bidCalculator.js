// LINT_TAG 524130DC06772160F16546899FA5A2066BECE66241A6D1D0D73176F85BA5FFB7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import bidCalculatorComponent from './bidCalculator.component';
import BidCalculatorService from './bidCalculator.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';
import partNumberFindFormModule from '../../common/partNumberFindForm/partNumberFindForm';
import supplierFindFormModule from '../../common/supplierFindForm/supplierFindForm';

let bidCalculator = angular.module('bidcalculator', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', TipAdminUIDrawer.name, 'tipqauicomponent', partNumberFindFormModule.name, supplierFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.bidcalculator', {
                "url":      '/bidcalculator',
                "template": '<bidcalculator></bidcalculator>'
            });
    })
    .directive('bidcalculator', bidCalculatorComponent)
    .factory('bidCalculatorService', BidCalculatorService.factory);
export default bidCalculator;
