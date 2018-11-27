// LINT_TAG 48BB8F4A9E6013F4D674E75AE76F4F9DDBD0E4E53E30B2C06E1B584F24FD104C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import ncCauseCorrectiveActionService from './ncCauseCorrectiveAction.svc';
import ncCauseCorrectiveActionComponent from './ncCauseCorrectiveAction.component';

let ncCauseCorrectiveAction = angular.module('ncCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccausecorrectiveaction', {
                url: '/nccausecorrectiveaction',
                template: '<nccausecorrectiveaction></nccausecorrectiveaction>'
            });
    })
.directive('nccausecorrectiveaction', ncCauseCorrectiveActionComponent)
.factory('ncCauseCorrectiveActionService', ncCauseCorrectiveActionService.factory);

export default ncCauseCorrectiveAction;