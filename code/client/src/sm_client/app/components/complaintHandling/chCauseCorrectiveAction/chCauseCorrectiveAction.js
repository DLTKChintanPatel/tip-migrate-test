// LINT_TAG 6246D4A6D1FBDA24E172B03CA17AEDB8C916F63039B6921371928B7613996466
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import chCauseCorrectiveActionService from './chCauseCorrectiveAction.svc';
import chCauseCorrectiveActionComponent from './chCauseCorrectiveAction.component';

let chCauseCorrectiveAction = angular.module('chCauseCorrectiveAction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform',
    // 'standardtextfindform', 'infodrilldownform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chcausecorrectiveaction', {
                "url":      '/chcausecorrectiveaction',
                "template": '<chcausecorrectiveaction></chcausecorrectiveaction>'
            });
    })
    .directive('chcausecorrectiveaction', chCauseCorrectiveActionComponent)
    .factory('chCauseCorrectiveActionService', chCauseCorrectiveActionService.factory);

export default chCauseCorrectiveAction;