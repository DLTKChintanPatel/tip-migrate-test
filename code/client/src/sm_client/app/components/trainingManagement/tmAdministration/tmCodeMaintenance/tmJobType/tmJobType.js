// LINT_TAG D3AEA75DAFFB22F1C66E14139BAD8D83F9A21703F70D23C1DC184E26B4AD40C0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdCategoryComponent from './mdCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdCategoryService from './mdCategory.svc';
import mdCategoryQuery from './mdCategoryQuery/mdCategoryQuery';
import mdCategoryList from './mdCategoryList/mdCategoryList';
import mdCategoryFormView from './mdCategoryFormView/mdCategoryFormView';
import mdCategoryDomain from './mdCategory.domain';

import 'angular-ui-sortable';

let mdCategory = angular.module('tmjobtype', [
    'ui.router',
    'ui.bootstrap',
    mdCategoryQuery.name,
    mdCategoryList.name,
    mdCategoryFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype', {
                "abstract": false,
                "url":      '/tmjobtype',
                "params":   {
                    "accessType": null,
                },
                "template": '<tmjobtype></tmjobtype>'
            });
    })
    .directive('tmjobtype', mdCategoryComponent)
    .factory('tmjobtypedomain', mdCategoryDomain.factory)
    .factory('tmjobtypeservice', mdCategoryService.factory);
export default mdCategory;