// LINT_TAG 7678803BFF4C3E821B33073B8BB9DABC0BEEACDA09EF1C5B60746DC6557B8400
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import caTypeRelCategoryCodeComponent from './caTypeRelCategoryCode.component';
import caTypeRelCategoryCodeService from './caTypeRelCategoryCode.svc';
import caCategoryFindFormModule from '../../../../../../common/caCategoryFindForm/caCategoryFindForm';

let caTypeRelCategoryCode = angular.module('caTypeRelCategoryCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caCategoryFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelcategorycode', {
                url: '/catyperelcategorycode',
                template: '<catyperelcategorycode></catyperelcategorycode>'
            });
    })
    .directive('catyperelcategorycode', caTypeRelCategoryCodeComponent)
    .factory('caTypeRelCategoryCodeService', caTypeRelCategoryCodeService.factory);

export default caTypeRelCategoryCode;
