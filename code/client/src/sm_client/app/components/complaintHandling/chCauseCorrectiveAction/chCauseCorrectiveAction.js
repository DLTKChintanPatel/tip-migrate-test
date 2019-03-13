// LINT_TAG D8BFC61D84652FD1EC97087434ED621431068E99825A23CBBDF57F2033BE98B3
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
import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';

let chCauseCorrectiveAction = angular.module('chCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'infodrilldownform', 'standardtextfindform'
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