'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sfeOrderStatusComponent from './sfeOrderStatus.component';
import sfeOrderStatusService from './sfeOrderStatus.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let sfeOrderStatus = angular.module('sfeorderstatus', [
	'ui.router','dx','ngSanitize','app.common', 
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeorderstatus', {
                url: '/sfeorderstatus',
                template: '<sfeorderstatus></sfeorderstatus>'
            });
    })
.directive('sfeorderstatus', sfeOrderStatusComponent)
.factory('sfeOrderStatusService', sfeOrderStatusService.factory);

export default sfeOrderStatus;