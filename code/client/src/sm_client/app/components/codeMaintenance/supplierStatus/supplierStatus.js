'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import supplierStatusComponent from './supplierStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import supplierStatusService from './supplierStatus.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let supplierStatus = angular.module('supplierstatus', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.supplierstatus', {
                url: '/supplierstatus',
                template: '<supplierstatus></supplierstatus>'
            });
    })
.directive('supplierstatus', supplierStatusComponent)
.factory('supplierStatusService', supplierStatusService.factory);

export default supplierStatus;
