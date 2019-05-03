// LINT_TAG CE7FC9E1991A660BA0D0C44EE6E9745B74B8A5CB313C66406B09C8E0C3A773C3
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
