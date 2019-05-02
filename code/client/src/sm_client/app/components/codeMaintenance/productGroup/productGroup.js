// LINT_TAG 4B4B35BBFB8D574238EE72ADC2E4C8CA6B384370117BE4376CD2E8B99D196F6C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import productGroupComponent from './productGroup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import productGroupService from './productGroup.svc';
import productGroupQuery from './productGroupQuery/productGroupQuery';
import productGroupList from './productGroupList/productGroupList';
import productGroupFormView from './productGroupFormView/productGroupFormView';
import productGroupDomain from './productGroup.domain';

import 'angular-ui-sortable';

let productGroup = angular.module('productgroup', [
    'ui.router',
    'ui.bootstrap',
    productGroupQuery.name,
    productGroupList.name,
    productGroupFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.productgroup', {
                "abstract": false,
                "url":      '/productgroup',
                "params":   {
                    "accessType": null,
                },
                "template": '<productgroup></productgroup>'
            });
    })
    .directive('productgroup', productGroupComponent)
    .factory('productgroupdomain', productGroupDomain.factory)
    .factory('productgroupservice', productGroupService.factory);
export default productGroup;
