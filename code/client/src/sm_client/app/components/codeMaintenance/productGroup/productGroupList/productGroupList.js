// LINT_TAG 1C9D7F43CCCC0525C27EEBEBD655D0329F26A765E4A0716DF159AC65045B9C85
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import productGroupListComponent from './productGroupList.component';
import productGroupListService from './productGroupList.svc';

let productGroupList = angular.module('productGroupList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productgroup.productgrouplist', {
                "url":      '/productgrouplist',
                "template": '<productgrouplist></productgrouplist>'
            });
    })
    .directive('productgrouplist', productGroupListComponent)
    .factory('productGroupListService', productGroupListService.factory);

export default productGroupList;
