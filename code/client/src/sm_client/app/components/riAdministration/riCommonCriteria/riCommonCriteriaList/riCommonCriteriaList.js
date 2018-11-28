// LINT_TAG E236BF737A27B98028934A021B43FAD318E13AE31AE9B519D6FC445E941145A0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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