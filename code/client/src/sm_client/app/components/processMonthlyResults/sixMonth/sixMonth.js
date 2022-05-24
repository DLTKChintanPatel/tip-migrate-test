'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sixMonthComponent from './sixMonth.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sixMonthService from './sixMonth.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let sixMonth = angular.module('sixMonth', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.sixmonth', {
                url: '/sixmonth',
                template: '<sixmonth></sixmonth>'
            });
    })
.directive('sixmonth', sixMonthComponent)
.factory('sixMonthService', sixMonthService.factory);

export default sixMonth;
