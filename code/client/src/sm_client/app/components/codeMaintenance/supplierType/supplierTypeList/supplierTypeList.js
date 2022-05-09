// LINT_TAG 5D3FC1508D4D0E67902E68738E075971D2677BB5FFF9FC9D25F6DE98951EE02B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import supplierTypeListComponent from './supplierTypeList.component';
import supplierTypeListService from './supplierTypeList.svc';

let supplierTypeList = angular.module('supplierTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.suppliertype.suppliertypelist', {
                "url":      '/suppliertypelist',
                "template": '<suppliertypelist></suppliertypelist>'
            });
    })
    .directive('suppliertypelist', supplierTypeListComponent)
    .factory('supplierTypeListService', supplierTypeListService.factory);

export default supplierTypeList;