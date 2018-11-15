// LINT_TAG 67A46D8CAB3570B002BAFF295F3922526B3744984AEB8A410260C3C532A0990A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmCategoryComponent from './dmCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmCategoryService from './dmCategory.svc';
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