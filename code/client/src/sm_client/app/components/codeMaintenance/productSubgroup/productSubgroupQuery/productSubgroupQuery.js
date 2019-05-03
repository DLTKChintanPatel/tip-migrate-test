// LINT_TAG 79BDF213A4E7FD2DA01C6693D37851B66BEFB96C3074CBBFE6DA8731F6F2650A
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
