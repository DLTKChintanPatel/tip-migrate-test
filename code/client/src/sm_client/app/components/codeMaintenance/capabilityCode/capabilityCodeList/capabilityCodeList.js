'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import capabilityCodeListComponent from './capabilityCodeList.component';
import capabilityCodeListService from './capabilityCodeList.svc';

let capabilityCodeList = angular.module('capabilityCodeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.capabilitycode.capabilitycodelist', {
                "url":      '/capabilitycodelist',
                "template": '<capabilitycodelist></capabilitycodelist>'
            });
    })
    .directive('capabilitycodelist', capabilityCodeListComponent)
    .factory('capabilityCodeListService', capabilityCodeListService.factory);

export default capabilityCodeList;