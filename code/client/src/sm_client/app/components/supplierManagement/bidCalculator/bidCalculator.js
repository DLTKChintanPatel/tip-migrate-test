// LINT_TAG 20F77618670338F7E1AE4479308A0F791FA4E1E19D02244100D9977C752FE81E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import bidCalculatorComponent from './bidCalculator.component';
import BidCalculatorService from './bidCalculator.svc';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import 'angular-ui-sortable';
import partNumberFindFormModule from '../../common/partNumberFindForm/partNumberFindForm';
import supplierFindFormModule from '../../common/supplierFindForm/supplierFindForm';

let bidCalculator = angular.module('bidcalculator', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', partNumberFindFormModule.name, supplierFindFormModule.name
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
