// LINT_TAG 184E00969D3DED5BA88D586039732202E61C75C0547D1BDE3E62A21DCBC410FB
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