// LINT_TAG 33B94C90FD3D088ACA9E9F8EAFCCEA24075534F6D09457D32EE6FF37848F238A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
