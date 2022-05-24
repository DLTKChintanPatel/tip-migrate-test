// LINT_TAG D7C4B8A955AD8157E28DEA4B185E067974214FF9311670833FA54D008D18DBE4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
