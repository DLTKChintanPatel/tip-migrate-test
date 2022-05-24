// LINT_TAG D0CFBAAF245D3A5B39E4D4314F7DE3B6653B557B39B63A37034E1BF5A1058F89
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import productGroupQueryComponent from './productGroupQuery.component';
import productGroupQueryService from './productGroupQuery.svc';

let productGroupQuery = angular.module('productGroupQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productgroup.productgroupquery', {
                "url":      '/productgroupquery',
                "template": '<productgroupquery></productgroupquery>'
            });
    })
    .directive('productgroupquery', productGroupQueryComponent)
    .factory('productGroupQueryService', productGroupQueryService.factory);

export default productGroupQuery;
