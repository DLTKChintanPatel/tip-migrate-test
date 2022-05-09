'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import capabilityCodeQueryComponent from './capabilityCodeQuery.component';
import capabilityCodeQueryService from './capabilityCodeQuery.svc';

let capabilityCodeQuery = angular.module('capabilityCodeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.capabilitycode.capabilitycodequery', {
                "url":      '/capabilitycodequery',
                "template": '<capabilitycodequery></capabilitycodequery>'
            });
    })
    .directive('capabilitycodequery', capabilityCodeQueryComponent)
    .factory('capabilityCodeQueryService', capabilityCodeQueryService.factory);

export default capabilityCodeQuery;