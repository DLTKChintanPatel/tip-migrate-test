// LINT_TAG D3F7D4334631EBC07B93BC15BBF1894521EDEA3DDC8106DF8DEA605D04469F4A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
