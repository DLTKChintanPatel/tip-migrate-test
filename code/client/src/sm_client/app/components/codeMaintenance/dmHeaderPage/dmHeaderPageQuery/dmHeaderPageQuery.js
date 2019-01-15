// LINT_TAG C625FDB1953423DD29E4E4F7C659D9F223B52AE9B69C6DF0618770188FB1749F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmHeaderPageQueryComponent from './dmHeaderPageQuery.component';
import dmHeaderPageQueryService from './dmHeaderPageQuery.svc';

let dmHeaderPageQuery = angular.module('dmHeaderPageQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagequery', {
                url: '/dmheaderpagequery',
                template: '<dmheaderpagequery></dmheaderpagequery>'
            });
    })
.directive('dmheaderpagequery', dmHeaderPageQueryComponent)
.factory('dmHeaderPageQueryService', dmHeaderPageQueryService.factory);

export default dmHeaderPageQuery;