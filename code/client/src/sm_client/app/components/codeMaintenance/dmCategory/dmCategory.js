// LINT_TAG D1B522725D851B363B92F3CAE87C5E8A4A95286ADD8A486F29F2B8F33291E91D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmCategoryComponent from './dmCategory.component';
import 'angular-sanitize';
import dmCategoryService from './dmCategory.svc';
import dmCategoryQuery from './dmCategoryQuery/dmCategoryQuery';
import dmCategoryList from './dmCategoryList/dmCategoryList';
import dmCategoryFormView from './dmCategoryFormView/dmCategoryFormView';
import dmCategoryDomain from './dmCategory.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let dmCategory = angular.module('app.dmcategory', [
    'ui.router',
    'ui.bootstrap',
    dmCategoryQuery.name,
    dmCategoryList.name,
    dmCategoryFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.dmcategory', {
                "abstract": true,
                "url":      '/dmcategory',
                "params":   {
                    "accessType": null,
                },
                "template": '<dmcategory></dmcategory>'
            });
    })
    .directive('dmcategory', dmCategoryComponent)
    .factory('dmcategorydomain', dmCategoryDomain.factory)
    .factory('dmcategoryservice', dmCategoryService.factory);
export default dmCategory;