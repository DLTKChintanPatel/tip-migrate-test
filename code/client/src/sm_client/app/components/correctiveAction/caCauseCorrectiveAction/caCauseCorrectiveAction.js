// LINT_TAG DA2935EFA05C1292E023FFB586F8CBA27E302FE8567ECB0DD19F818EF32B13A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caCauseCorrectiveActionComponent from './caCauseCorrectiveAction.component';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import caCauseCorrectiveActionService from './caCauseCorrectiveAction.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let caCauseCorrectiveAction = angular.module('caCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cacausecorrectiveaction', {
                url: '/cacausecorrectiveaction',
                template: '<cacausecorrectiveaction></cacausecorrectiveaction>'
            });
    })
.directive('cacausecorrectiveaction', caCauseCorrectiveActionComponent)
.factory('caCauseCorrectiveActionService', caCauseCorrectiveActionService.factory);

export default caCauseCorrectiveAction;