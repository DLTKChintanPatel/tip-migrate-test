// LINT_TAG 4261F88C18E2CECC3E1005028051A6443ED504270B8BEF2F1D6E3933F56B854B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import findingCodeQueryComponent from './findingCodeQuery.component';
import findingCodeQueryService from './findingCodeQuery.svc';

let findingCodeQuery = angular.module('findingCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.findingcode.findingcodequery', {
                url: '/findingcodequery',
                template: '<findingcodequery></findingcodequery>'
            });
    })
.directive('findingcodequery', findingCodeQueryComponent)
.factory('findingCodeQueryService', findingCodeQueryService.factory);

export default findingCodeQuery;