// LINT_TAG 44DFBF6DCF13252F14B1D35DA5072CB04D4455A77E049450B73B06BA1E37C58B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import partCriticalityCodeQueryComponent from './partCriticalityCodeQuery.component';
import partCriticalityCodeQueryService from './partCriticalityCodeQuery.svc';

let partCriticalityCodeQuery = angular.module('partCriticalityCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partcriticalitycode.partcriticalitycodequery', {
                url: '/partcriticalitycodequery',
                template: '<partcriticalitycodequery></partcriticalitycodequery>'
            });
    })
.directive('partcriticalitycodequery', partCriticalityCodeQueryComponent)
.factory('partCriticalityCodeQueryService', partCriticalityCodeQueryService.factory);

export default partCriticalityCodeQuery;
