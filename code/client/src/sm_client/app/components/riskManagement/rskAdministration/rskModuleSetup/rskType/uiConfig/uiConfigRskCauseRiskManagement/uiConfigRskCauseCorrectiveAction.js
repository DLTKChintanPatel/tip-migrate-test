// LINT_TAG B4EB61747DC076ADC2F00CF66D94F35FF909B1CC4E64AFEFAF34ED07DCF2036B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import rskCauseCorrectiveActionService from '../../../../../rskCauseCorrectiveAction/rskCauseCorrectiveAction.svc';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../rskCauseCorrectiveAction/rskCauseCorrectiveAction.html!text';
import controller from '../../../../../rskCauseCorrectiveAction/rskCauseCorrectiveAction.controller';

let rskTypeUiConfigRskCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};
let rskCauseCorrectiveAction = angular.module('rskTypeUiConfigRskCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskcausecorrectiveaction', {
                url: '/rskcausecorrectiveaction',
                template: '<rskcausecorrectiveaction></rskcausecorrectiveaction>'
            });
    })
.directive('rsktypeuiconfigrskcausecorrectiveaction', rskTypeUiConfigRskCauseCorrectiveActionComponent)
.factory('rskCauseCorrectiveActionService', rskCauseCorrectiveActionService.factory);

export default rskCauseCorrectiveAction;