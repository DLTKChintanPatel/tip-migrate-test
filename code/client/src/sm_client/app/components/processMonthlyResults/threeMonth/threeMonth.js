'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import threeMonthComponent from './threeMonth.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import threeMonthService from './threeMonth.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let threeMonth = angular.module('threeMonth', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.threemonth', {
                url: '/threemonth',
                template: '<threemonth></threemonth>'
            });
    })
.directive('threemonth', threeMonthComponent)
.factory('threeMonthService', threeMonthService.factory);

export default threeMonth;
