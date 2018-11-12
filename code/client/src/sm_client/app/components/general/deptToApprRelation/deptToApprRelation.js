// LINT_TAG B97F78B7128830AD38C07E9464AED934AD448CEFA3785DF5AC7056F57C6EE0D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmCategoryComponent from './dmCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmCategoryService from './deptToApprRelation.svc';
import dmCategoryQuery from './dmCategoryQuery/dmCategoryQuery';
import dmCategoryList from './dmCategoryList/dmCategoryList';
import dmCategoryFormView from './dmCategoryFormView/dmCategoryFormView';
import dmCategoryDomain from './dmCategory.domain';

import 'angular-ui-sortable';

let dmCategory = angular.module('app.dmcategory', [
    'ui.router',
    'ui.bootstrap',
    dmCategoryQuery.name,
    dmCategoryList.name,
    dmCategoryFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.dmcategory', {
                abstract: true,
                url: '/dmcategory',
                template: '<dmcategory></dmcategory>'
            });
    })
.directive('dmcategory', dmCategoryComponent)
.factory('dmcategorydomain', dmCategoryDomain.factory)
.factory('dmcategoryservice', dmCategoryService.factory);
export default dmCategory;