'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import twelveMonthComponent from './twelveMonth.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import twelveMonthService from './twelveMonth.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let twelveMonth = angular.module('twelveMonth', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.twelvemonth', {
                url: '/twelvemonth',
                template: '<twelvemonth></twelvemonth>'
            });
    })
.directive('twelvemonth', twelveMonthComponent)
.factory('twelveMonthService', twelveMonthService.factory);

export default twelveMonth;
