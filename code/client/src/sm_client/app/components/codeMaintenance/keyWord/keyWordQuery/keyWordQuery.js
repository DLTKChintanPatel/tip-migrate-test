// LINT_TAG 14B6738110B98A608B7074B01F50FE540D76CF3F25FFE6A8C8DD9FC427CC7C17
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import keyWordQueryComponent from './keyWordQuery.component';
import keyWordQueryService from './keyWordQuery.svc';

let keyWordQuery = angular.module('keyWordQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordquery', {
                url: '/keywordquery',
                template: '<keywordquery></keywordquery>'
            });
    })
.directive('keywordquery', keyWordQueryComponent)
.factory('keyWordQueryService', keyWordQueryService.factory);

export default keyWordQuery;