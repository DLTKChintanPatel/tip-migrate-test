'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import supplierStatusListComponent from './supplierStatusList.component';
import supplierStatusListService from './supplierStatusList.svc';

let supplierStatusList = angular.module('supplierStatusList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.supplierstatus.supplierstatuslist', {
                "url":      '/supplierstatuslist',
                "template": '<supplierstatuslist></supplierstatuslist>'
            });
    })
    .directive('supplierstatuslist', supplierStatusListComponent)
    .factory('supplierStatusListService', supplierStatusListService.factory);

export default supplierStatusList;