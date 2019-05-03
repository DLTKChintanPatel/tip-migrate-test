// LINT_TAG 391A1FDD9217938886BAF309954FB1420BB14F34E9E3A2922A135259A31287A2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
