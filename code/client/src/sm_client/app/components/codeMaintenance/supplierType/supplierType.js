'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import supplierTypeComponent from './supplierType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import supplierTypeService from './supplierType.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let supplierType = angular.module('suppliertype', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.suppliertype', {
                url: '/suppliertype',
                template: '<suppliertype></suppliertype>'
            });
    })
.directive('suppliertype', supplierTypeComponent)
.factory('supplierTypeService', supplierTypeService.factory);

export default supplierType;
