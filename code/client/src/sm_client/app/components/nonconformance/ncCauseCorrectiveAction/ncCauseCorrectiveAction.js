// LINT_TAG E5CA23555BB2D99130F77545F99E8084A98AED3C8C684AC6B7732B2C88DC1FC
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