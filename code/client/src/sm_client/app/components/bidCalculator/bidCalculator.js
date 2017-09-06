'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import bidCalculatorComponent from './bidCalculator.component';
import BidCalculatorDomain from './bidCalculator.domain';
import BidCalculatorService from './bidCalculator.svc';
import Grid from '../grid/grid';
import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../common/tipqaUi/tipqaUi';
import 'angular-ui-sortable';

let bidCalculator = angular.module('app.bidcalculator', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.bidcalculator', {
                url: '/bidcalculator',
                template: '<bidcalculator></bidcalculator>'
            });
    })
.directive('bidcalculator', bidCalculatorComponent)
.factory('bidCalculatorService', BidCalculatorService.factory)
.factory('bidcalculatordomain', BidCalculatorDomain.factory);
export default bidCalculator;