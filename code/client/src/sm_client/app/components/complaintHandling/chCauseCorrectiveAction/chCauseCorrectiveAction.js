// LINT_TAG 8BF184B1E1E1FA33FB795ED08FD735092D91A0F193B29B072D6C136C1F1238FC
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
import chCauseCorrectiveActionService from './chCauseCorrectiveAction.svc';
import chCauseCorrectiveActionComponent from './chCauseCorrectiveAction.component';

let chCauseCorrectiveAction = angular.module('chCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chcausecorrectiveaction', {
                url: '/chcausecorrectiveaction',
                template: '<chcausecorrectiveaction></chcausecorrectiveaction>'
            });
    })
.directive('chcausecorrectiveaction', chCauseCorrectiveActionComponent)
.factory('chCauseCorrectiveActionService', chCauseCorrectiveActionService.factory);

export default chCauseCorrectiveAction;