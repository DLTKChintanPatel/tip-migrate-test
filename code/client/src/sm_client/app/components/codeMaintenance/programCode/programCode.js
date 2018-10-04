// LINT_TAG 1146BD78CD38121A2090F5EEBB4D9501D1A994C5614F9B0486FA26E8E6FE625C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import programCodeComponent from './programCode.component';
import 'angular-sanitize';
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