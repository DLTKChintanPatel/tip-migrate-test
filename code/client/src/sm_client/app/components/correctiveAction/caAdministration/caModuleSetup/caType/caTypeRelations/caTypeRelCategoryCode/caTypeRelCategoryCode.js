// LINT_TAG 5EEA7FF1A15BD035D1D578D926E7617E7438B15BF1DD3AB3C955296877FCD3F9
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
