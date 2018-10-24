// LINT_TAG C705F3F310DF67C17E04BB515952B75D61FB86F7D8CD0E44E77757D1498EB040
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import shipmentsComponent from './shipments.component';
import ShipmentsService from './shipments.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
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