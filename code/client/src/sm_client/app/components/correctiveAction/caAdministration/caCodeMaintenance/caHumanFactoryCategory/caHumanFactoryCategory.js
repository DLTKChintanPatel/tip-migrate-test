// LINT_TAG 54677AD0833899BBA7F6777BD6EEF882F692EC5EF9F941BF471B4D342B8FCAF4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import caHumanFactoryCategoryComponent from './caHumanFactoryCategory.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caHumanFactoryCategoryService from './caHumanFactoryCategory.svc';
import caHumanFactoryCategoryQuery from './caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery';
import caHumanFactoryCategoryList from './caHumanFactoryCategoryList/caHumanFactoryCategoryList';
import caHumanFactoryCategoryFormView from './caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView';
import caHumanFactoryCategoryDomain from './caHumanFactoryCategory.domain';

import 'angular-ui-sortable';

let caHumanFactoryCategory = angular.module('app.cahumanfactorycategory', [
    'ui.router',
    'ui.bootstrap',
    caHumanFactoryCategoryQuery.name,
    caHumanFactoryCategoryList.name,
    caHumanFactoryCategoryFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cahumanfactorycategory', {
                abstract: true,
                url: '/cahumanfactorycategory',
                template: '<cahumanfactorycategory></cahumanfactorycategory>'
            });
    })
.directive('cahumanfactorycategory', caHumanFactoryCategoryComponent)
.factory('cahumanfactorycategorydomain', caHumanFactoryCategoryDomain.factory)
.factory('cahumanfactorycategoryservice', caHumanFactoryCategoryService.factory);
export default caHumanFactoryCategory;