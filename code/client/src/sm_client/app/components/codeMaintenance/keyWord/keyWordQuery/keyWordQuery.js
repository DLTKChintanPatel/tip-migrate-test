// LINT_TAG 4FEB0D7CCF55665D2EF04A45AC3813077F43E74F10B9B48A835E0ADFA12284E6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import keywordQueryComponent from './keywordQuery.component';
import keywordQueryService from './keywordQuery.svc';

let keywordQuery = angular.module('keywordQuery', [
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
.directive('keywordquery', keywordQueryComponent)
.factory('keywordQueryService', keywordQueryService.factory);

export default keywordQuery;