// LINT_TAG 5C232233708F5B8F45D197E2CA1D8DF4C469EA042D6E3F2B9AC6B0C58C065231
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                "template": '<nccausecorrectiveaction></nccausecorrectiveaction>',
                "params":   {
                    "reverse": false
                },
            });
    })
    .directive('nccausecorrectiveaction', ncCauseCorrectiveActionComponent)
    .factory('ncCauseCorrectiveActionService', ncCauseCorrectiveActionService.factory);

export default ncCauseCorrectiveAction;
