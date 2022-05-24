// LINT_TAG 83258D32BCA399BB5F093B994BB3B1248D1406DAA021F0CFFC3B2BC1E9DD897F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import supplierTypeFormViewComponent from './supplierTypeFormView.component';
import supplierTypeFormViewService from './supplierTypeFormView.svc';

let supplierTypeFormView = angular.module('supplierTypeFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.suppliertype.suppliertypeformview', {
                "url":      '/suppliertypeformview',
                "template": '<suppliertypeformview></suppliertypeformview>'
            });
    })
    .directive('suppliertypeformview', supplierTypeFormViewComponent)
    .factory('supplierTypeFormViewService', supplierTypeFormViewService.factory);

export default supplierTypeFormView;