// LINT_TAG F2EB86C2E21B42AAE62684D9B6BA3B0F122518A495D1894E8CBE7301D04A5B2A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import productSubgroupQueryComponent from './productSubgroupQuery.component';
import productSubgroupQueryService from './productSubgroupQuery.svc';

let productSubgroupQuery = angular.module('productSubgroupQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productsubgroup.productsubgroupquery', {
                "url":      '/productsubgroupquery',
                "template": '<productsubgroupquery></productsubgroupquery>'
            });
    })
    .directive('productsubgroupquery', productSubgroupQueryComponent)
    .factory('productSubgroupQueryService', productSubgroupQueryService.factory);

export default productSubgroupQuery;
