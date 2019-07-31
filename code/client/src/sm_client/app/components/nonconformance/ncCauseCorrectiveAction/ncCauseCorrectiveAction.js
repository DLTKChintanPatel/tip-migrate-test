// LINT_TAG 7D1B484F396D7C986248A8298A17F72A97AB1AC4E4781C33B94AD963980C89D8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncCauseCorrectiveActionService from './ncCauseCorrectiveAction.svc';
import ncCauseCorrectiveActionComponent from './ncCauseCorrectiveAction.component';

let ncCauseCorrectiveAction = angular.module('ncCauseCorrectiveAction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccausecorrectiveaction', {
                "url":      '/nccausecorrectiveaction',
                "template": '<nccausecorrectiveaction></nccausecorrectiveaction>'
            });
    })
    .directive('nccausecorrectiveaction', ncCauseCorrectiveActionComponent)
    .factory('ncCauseCorrectiveActionService', ncCauseCorrectiveActionService.factory);

export default ncCauseCorrectiveAction;