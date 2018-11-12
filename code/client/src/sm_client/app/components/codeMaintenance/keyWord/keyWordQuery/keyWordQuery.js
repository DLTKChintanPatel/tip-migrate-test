// LINT_TAG EEE8765693480CDD89708D283C125DB89DE2110CDEC811B6D516F99019FB77B2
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