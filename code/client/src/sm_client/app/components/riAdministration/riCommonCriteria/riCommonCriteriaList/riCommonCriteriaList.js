// LINT_TAG 9F8409581843170DECD1A42D9590173DA145BEB04056E1C87AA731F2D9957171
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riCommonCriteriaListComponent from './riCommonCriteriaList.component';
import riCommonCriteriaListService from './riCommonCriteriaList.svc';

let riCommonCriteriaList = angular.module('riCommonCriteriaList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria.ricommoncriterialist', {
                url: '/ricommoncriterialist',
                template: '<ricommoncriterialist></ricommoncriterialist>',
            });
    })
.directive('ricommoncriterialist', riCommonCriteriaListComponent)
.factory('riCommonCriteriaListService', riCommonCriteriaListService.factory);

export default riCommonCriteriaList;