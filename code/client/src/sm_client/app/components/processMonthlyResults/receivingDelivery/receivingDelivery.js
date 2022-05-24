'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import receivingDeliveryComponent from './receivingDelivery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import receivingDeliveryService from './receivingDelivery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let receivingDelivery = angular.module('receivingDelivery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.receivingdelivery', {
                url: '/receivingdelivery',
                template: '<receivingdelivery></receivingdelivery>',
                params: { 
                    ratingBySupplier: null,
                    ratingByPartNumber: null,
                    ratingByCommodityCode: null,
                    supplier: null,
                    ratingMonth: null,
                    ratingYear: null,
                    businessUnit: null,
                    doNotCalculateRating: null
                }
            });
    })
.directive('receivingdelivery', receivingDeliveryComponent)
.factory('receivingDeliveryService', receivingDeliveryService.factory);

export default receivingDelivery;
