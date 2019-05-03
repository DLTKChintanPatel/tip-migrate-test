// LINT_TAG 1033836EAE24F24683B8DD79AF72CD6DA3EDBF129AF800E114677D5E04FD03A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import productSubgroupComponent from './productSubgroup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import productSubgroupService from './productSubgroup.svc';
import productSubgroupQuery from './productSubgroupQuery/productSubgroupQuery';
import productSubgroupList from './productSubgroupList/productSubgroupList';
import productSubgroupFormView from './productSubgroupFormView/productSubgroupFormView';
import productSubgroupDomain from './productSubgroup.domain';

import 'angular-ui-sortable';

let productSubgroup = angular.module('productsubgroup', [
    'ui.router',
    'ui.bootstrap',
    productSubgroupQuery.name,
    productSubgroupList.name,
    productSubgroupFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productsubgroup', {
                "abstract": false,
                "url":      '/productsubgroup',
                "params":   {
                    "accessType": null,
                },
                "template": '<productsubgroup></productsubgroup>'
            });
    })
    .directive('productsubgroup', productSubgroupComponent)
    .factory('productsubgroupdomain', productSubgroupDomain.factory)
    .factory('productsubgroupservice', productSubgroupService.factory);
export default productSubgroup;
