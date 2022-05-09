// LINT_TAG 4D444745F263F7EAEA2265C5C7F073E660085DB8DC65269C09A88BCB1010F02E
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import mdCategoryCodeQueryComponent from './mdCategoryCodeQuery.component';
import mdCategoryCodeQueryService from './mdCategoryCodeQuery.svc';

let mdCategoryCodeQuery = angular.module('mdCategoryCodeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdcategorycode.mdcategorycodequery', {
                "url":      '/mdcategorycodequery',
                "template": '<mdcategorycodequery></mdcategorycodequery>'
            });
    })
    .directive('mdcategorycodequery', mdCategoryCodeQueryComponent)
    .factory('mdCategoryCodeQueryService', mdCategoryCodeQueryService.factory);

export default mdCategoryCodeQuery;