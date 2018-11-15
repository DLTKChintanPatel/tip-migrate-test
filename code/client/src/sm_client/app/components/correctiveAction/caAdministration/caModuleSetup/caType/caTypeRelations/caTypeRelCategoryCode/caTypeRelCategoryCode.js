// LINT_TAG 2AD9ADF3AE8B71A35DC43EF46BD3844B3ACA36979CFD25BF13AFB763A68CB4B8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
