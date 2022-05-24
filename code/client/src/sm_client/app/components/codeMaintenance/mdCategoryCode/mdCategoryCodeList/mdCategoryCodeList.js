// LINT_TAG C224211B788E066B92AED53A731D03EF17F6EC61E045182D01BC6DAD2D60D557
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from  './../../../grid/grid';
import mdCategoryCodeListComponent from './mdCategoryCodeList.component';
import mdCategoryCodeListService from './mdCategoryCodeList.svc';

let mdCategoryCodeList = angular.module('mdCategoryCodeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdcategorycode.mdcategorycodelist', {
                "url":      '/mdcategoryCodelist',
                "template": '<mdcategorycodelist></mdcategorycodelist>'
            });
    })
    .directive('mdcategorycodelist', mdCategoryCodeListComponent)
    .factory('mdCategoryCodeListService', mdCategoryCodeListService.factory);

export default mdCategoryCodeList;