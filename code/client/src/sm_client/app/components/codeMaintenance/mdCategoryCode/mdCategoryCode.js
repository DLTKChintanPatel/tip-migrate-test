// LINT_TAG D481EAAC0E98BC0669FA3C47D5EC3FE9989B38B2D2112A5012027A2AFE4AF169
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdCategoryCodeService from './mdCategoryCode.svc';
import mdCategoryCodeDomain from './mdCategoryCode.domain';
import mdCategoryCodeComponent from './mdCategoryCode.component';
import mdCategoryCodeList from './mdCategoryCodeList/mdCategoryCodeList';
import mdCategoryCodeQuery from './mdCategoryCodeQuery/mdCategoryCodeQuery';
import mdCategoryCodeFormView from './mdCategoryCodeFormView/mdCategoryCodeFormView';
import messageDialogboxService from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let mdCategoryCode = angular.module('app.codemaintenance.mdCategoryCode', [
    'ui.router',
    'ui.bootstrap',
    mdCategoryCodeQuery.name,
    mdCategoryCodeList.name,
    mdCategoryCodeFormView.name,
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.mdcategorycode', {
                "abstract": true,
                "url":      '/mdcategorycode',
                "template": '<mdcategorycode></mdcategorycode>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('mdcategorycode', mdCategoryCodeComponent)
    .factory('mdCategoryCodeDomain', mdCategoryCodeDomain.factory)
    .factory('mdCategoryCodeService', mdCategoryCodeService.factory);

export default mdCategoryCode;