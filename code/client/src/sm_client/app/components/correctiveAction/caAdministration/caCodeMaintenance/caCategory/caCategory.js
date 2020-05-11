// LINT_TAG C12C49BFE59C56FE8E5A752802677EC8C1AFD6901B974C4F3F96B84A154CC2CD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import caCategoryComponent from './caCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import caCategoryService from './caCategory.svc';
import caCategoryQuery from './caCategoryQuery/caCategoryQuery';
import caCategoryList from './caCategoryList/caCategoryList';
import caCategoryFormView from './caCategoryFormView/caCategoryFormView';
import caCategoryDomain from './caCategory.domain';
import messageDialogboxService from './../../../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let caCategory = angular.module('app.cacategory', [
    'ui.router',
    'ui.bootstrap',
    caCategoryQuery.name,
    caCategoryList.name,
    caCategoryFormView.name,
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cacategory', {
                "abstract": true,
                "url":      '/cacategory',
                "template": '<cacategory></cacategory>'
            });
    })
    .directive('cacategory', caCategoryComponent)
    .factory('cacategorydomain', caCategoryDomain.factory)
    .factory('cacategoryservice', caCategoryService.factory);
export default caCategory;