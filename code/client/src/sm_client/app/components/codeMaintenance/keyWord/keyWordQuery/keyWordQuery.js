// LINT_TAG BE29C958A1CA3E5E20025B924D32BACB7EB56C2D6F04266F41C3728AD9BC4A0C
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