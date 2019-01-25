// LINT_TAG 76D55490910FD052AA28F73A1D3AFCE3B6CFD211905930AC092C7A3D457E9964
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