'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import pmrNonconformanceComponent from './pmrNonconformance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import pmrNonconformanceService from './pmrNonconformance.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let pmrNonconformance = angular.module('pmrNonconformance', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.pmrnonconformance', {
                url: '/pmrnonconformance',
                template: '<pmrnonconformance></pmrnonconformance>'
            });
    })
.directive('pmrnonconformance', pmrNonconformanceComponent)
.factory('pmrNonconformanceService', pmrNonconformanceService.factory);

export default pmrNonconformance;
