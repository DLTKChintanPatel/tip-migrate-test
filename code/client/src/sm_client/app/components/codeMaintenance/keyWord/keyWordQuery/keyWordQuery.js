// LINT_TAG 4F3A1F36E450CF03B4F0E6336B780E3D246B810552243EC505AA48459F5457B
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