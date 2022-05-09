// LINT_TAG 2DF2591A29669E92EC2DF52A6BC7D494854A971E936B7D04C92835CD1A483E44
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riClauseQueryComponent from './riClauseQuery.component';
import riClauseQueryService from './riClauseQuery.svc';

let riClauseQuery = angular.module('riClauseQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause.riclausequery', {
                url: '/riclausequery',
                template: '<riclausequery></riclausequery>'
            });
    })
.directive('riclausequery', riClauseQueryComponent)
.factory('riClauseQueryService', riClauseQueryService.factory);

export default riClauseQuery;