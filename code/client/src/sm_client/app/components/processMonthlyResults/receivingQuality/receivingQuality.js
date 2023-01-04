'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import receivingQualityComponent from './receivingQuality.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import receivingQualityService from './receivingQuality.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let receivingQuality = angular.module('receivingQuality', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.receivingquality', {
                url: '/receivingquality',
                template: '<receivingquality></receivingquality>'
            });
    })
.directive('receivingquality', receivingQualityComponent)
.factory('receivingQualityService', receivingQualityService.factory);

export default receivingQuality;
