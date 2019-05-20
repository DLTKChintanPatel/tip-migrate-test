// LINT_TAG 5C77A1DA55A6E90BD9D2AB8C793CDA1822AA4FABC1C9DB3FD977EF7B0025E619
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

let bidCalculator = angular.module('bidcalculator', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', partNumberFindFormModule.name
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