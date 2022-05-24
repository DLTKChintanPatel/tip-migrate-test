'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import poDeliveryComponent from './poDelivery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import poDeliveryService from './poDelivery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let poDelivery = angular.module('poDelivery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.podelivery', {
                url: '/podelivery',
                template: '<podelivery></podelivery>'
            });
    })
.directive('podelivery', poDeliveryComponent)
.factory('poDeliveryService', poDeliveryService.factory);

export default poDelivery;
