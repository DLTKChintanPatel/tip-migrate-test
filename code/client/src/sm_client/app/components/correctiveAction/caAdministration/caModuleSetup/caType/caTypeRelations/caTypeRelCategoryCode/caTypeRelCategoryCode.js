// LINT_TAG DAF60B5A427EE3573EC83219E0D4816C149A0F0653F40959D58E7842204D9A20
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caTypeRelCategoryCodeComponent from './caTypeRelCategoryCode.component';
import caTypeRelCategoryCodeService from './caTypeRelCategoryCode.svc';
import categoryCodeFindFormModule from '../../../../../../common/categoryCodeFindForm/categoryCodeFindForm';

let caTypeRelCategoryCode = angular.module('caTypeRelCategoryCode', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    categoryCodeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelcategorycode', {
                "url":      '/catyperelcategorycode',
                "template": '<catyperelcategorycode></catyperelcategorycode>'
            });
    })
    .directive('catyperelcategorycode', caTypeRelCategoryCodeComponent)
    .factory('caTypeRelCategoryCodeService', caTypeRelCategoryCodeService.factory);

export default caTypeRelCategoryCode;
