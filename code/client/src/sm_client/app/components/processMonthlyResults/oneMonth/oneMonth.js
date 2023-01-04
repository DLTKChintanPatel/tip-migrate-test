'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import oneMonthComponent from './oneMonth.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import oneMonthService from './oneMonth.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let oneMonth = angular.module('oneMonth', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.onemonth', {
                url: '/onemonth',
                template: '<onemonth></onemonth>'
            });
    })
.directive('onemonth', oneMonthComponent)
.factory('oneMonthService', oneMonthService.factory);

export default oneMonth;
