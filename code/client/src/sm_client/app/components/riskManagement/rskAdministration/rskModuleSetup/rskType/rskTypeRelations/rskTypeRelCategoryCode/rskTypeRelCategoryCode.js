// LINT_TAG DAF60B5A427EE3573EC83219E0D4816C149A0F0653F40959D58E7842204D9A20
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelCategoryCodeComponent from './rskTypeRelCategoryCode.component';
import rskTypeRelCategoryCodeService from './rskTypeRelCategoryCode.svc';
import categoryCodeFindFormModule from '../../../../../../common/categoryCodeFindForm/categoryCodeFindForm';

let rskTypeRelCategoryCode = angular.module('rskTypeRelCategoryCode', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    categoryCodeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelcategorycode', {
                "url":      '/rsktyperelcategorycode',
                "template": '<rsktyperelcategorycode></rsktyperelcategorycode>'
            });
    })
    .directive('rsktyperelcategorycode', rskTypeRelCategoryCodeComponent)
    .factory('rskTypeRelCategoryCodeService', rskTypeRelCategoryCodeService.factory);

export default rskTypeRelCategoryCode;
