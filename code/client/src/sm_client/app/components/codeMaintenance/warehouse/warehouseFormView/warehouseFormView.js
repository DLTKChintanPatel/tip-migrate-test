// LINT_TAG 46A629E0FD6623BD8F9B255AE7787177F36BBDDEF96C39F5511A741CC6C1D48C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import warehouseFormViewComponent from './warehouseFormView.component';
import warehouseFormViewService from './warehouseFormView.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';

let warehouseFormView = angular.module('warehouseFormView', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
	locationCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse.warehouseformview', {
                url: '/warehouseformview',
                template: '<warehouseformview></warehouseformview>'
            });
    })
.directive('warehouseformview', warehouseFormViewComponent)
.factory('warehouseFormViewService', warehouseFormViewService.factory);

export default warehouseFormView;