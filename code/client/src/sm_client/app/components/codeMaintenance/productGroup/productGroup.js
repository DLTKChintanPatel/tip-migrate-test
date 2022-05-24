// LINT_TAG 5E4C0AFC1FD0E5A63F24232937F37FB6FBB3865B25B54DABFA43F9BAEEC1C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import productGroupComponent from './productGroup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
