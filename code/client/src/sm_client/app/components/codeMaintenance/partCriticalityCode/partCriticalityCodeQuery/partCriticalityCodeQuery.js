// LINT_TAG 8F53847BFC517ABE6913D7D586CEA86FB97A814A07C2B45FBE6E8C0822EF2503
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import partCriticalityCodeQueryComponent from './partCriticalityCodeQuery.component';
import partCriticalityCodeQueryService from './partCriticalityCodeQuery.svc';

let partCriticalityCodeQuery = angular.module('partCriticalityCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.partcriticalitycode.partcriticalitycodequery', {
                url: '/partcriticalitycodequery',
                template: '<partcriticalitycodequery></partcriticalitycodequery>'
            });
    })
.directive('partcriticalitycodequery', partCriticalityCodeQueryComponent)
.factory('partCriticalityCodeQueryService', partCriticalityCodeQueryService.factory);

export default partCriticalityCodeQuery;