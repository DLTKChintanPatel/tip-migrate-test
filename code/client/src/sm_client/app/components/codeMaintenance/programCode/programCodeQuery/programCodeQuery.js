// LINT_TAG 5EBC2655F91EA93889E7A93FFFA55009E549BD53CAC4BE34F724F4DF3F6034AC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeQueryComponent from './programCodeQuery.component';
import programCodeQueryService from './programCodeQuery.svc';

let programCodeQuery = angular.module('programCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodequery', {
                url: '/programcodequery',
                template: '<programcodequery></programcodequery>'
            });
    })
.directive('programcodequery', programCodeQueryComponent)
.factory('programCodeQueryService', programCodeQueryService.factory);

export default programCodeQuery;