// LINT_TAG 73F09D5ABBFC999A054B679B2865BF8C99BFADF08D26664BC96678462E169E3E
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
