// LINT_TAG 3410A6EAAFB592A599BBB8F9EBBD7F20C05A144085B34C0F958A450A22740CD5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import shipmentsComponent from './shipments.component';
import ShipmentsService from './shipments.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';

let shipments = angular.module('shipments', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
    'ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.purchasingdetail.shipments', {
                url: '/shipments',
                template: '<shipments></shipments>'
            });
    })
.directive('shipments', shipmentsComponent)
.factory('ShipmentsService', ShipmentsService.factory);
export default shipments;