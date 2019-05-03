// LINT_TAG 9D4BC4EA17E41D1E8E7E406369BADCAD3FEBF589C39A83874C16B37EE089902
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
