// LINT_TAG 89D63EB2BB3613A637712678FDA0E9FEE4F5E6FEB9003DFC22F6764AC4BB55C6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import productSubgroupListComponent from './productSubgroupList.component';
import productSubgroupListService from './productSubgroupList.svc';

let productSubgroupList = angular.module('productSubgroupList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productsubgroup.productsubgrouplist', {
                "url":      '/productsubgrouplist',
                "template": '<productsubgrouplist></productsubgrouplist>'
            });
    })
    .directive('productsubgrouplist', productSubgroupListComponent)
    .factory('productSubgroupListService', productSubgroupListService.factory);

export default productSubgroupList;
