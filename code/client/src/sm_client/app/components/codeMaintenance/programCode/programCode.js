// LINT_TAG 469F9C8E45E60D1C55A09CCCF87D1275F7EF4D4AE637AABE7D81E98E6FE1ED6C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import programCodeComponent from './programCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import programCodeService from './programCode.svc';
import programCodeQuery from './programCodeQuery/programCodeQuery';
import programCodeList from './programCodeList/programCodeList';
import programCodeFormView from './programCodeFormView/programCodeFormView';
import programCodeDomain from './programCode.domain';

import 'angular-ui-sortable';

let programCode = angular.module('programcode', [
    'ui.router',
    'ui.bootstrap',
    programCodeQuery.name,
    programCodeList.name,
    programCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode', {
                abstract: false,
                url: '/programcode',
                params: {
                    accessType: null,
                },
                template: '<programcode></programcode>'
            });
    })
.directive('programcode', programCodeComponent)
.factory('programcodedomain', programCodeDomain.factory)
.factory('programcodeservice', programCodeService.factory)
export default programCode;