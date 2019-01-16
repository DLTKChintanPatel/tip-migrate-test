// LINT_TAG A04CB62DC43993A390D11860BBC3E151C91A9848CB4A7A4C80156595C2E05436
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