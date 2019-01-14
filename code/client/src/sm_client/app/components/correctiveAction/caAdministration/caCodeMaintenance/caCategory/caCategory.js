// LINT_TAG 54677AD0833899BBA7F6777BD6EEF882F692EC5EF9F941BF471B4D342B8FCAF4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import caCategoryComponent from './caCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caCategoryService from './caCategory.svc';
import caCategoryQuery from './caCategoryQuery/caCategoryQuery';
import caCategoryList from './caCategoryList/caCategoryList';
import caCategoryFormView from './caCategoryFormView/caCategoryFormView';
import caCategoryDomain from './caCategory.domain';

import 'angular-ui-sortable';

let caCategory = angular.module('app.cacategory', [
    'ui.router',
    'ui.bootstrap',
    caCategoryQuery.name,
    caCategoryList.name,
    caCategoryFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cacategory', {
                abstract: true,
                url: '/cacategory',
                template: '<cacategory></cacategory>'
            });
    })
.directive('cacategory', caCategoryComponent)
.factory('cacategorydomain', caCategoryDomain.factory)
.factory('cacategoryservice', caCategoryService.factory);
export default caCategory;