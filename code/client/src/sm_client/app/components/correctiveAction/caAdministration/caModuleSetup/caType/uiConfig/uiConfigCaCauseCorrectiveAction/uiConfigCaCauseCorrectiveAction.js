// LINT_TAG 8384C7EDAA683C5D5EF0096C0288A84B87F7598D340988AC74FD1C9AA845BC22
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../../grid/grid';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import caCauseCorrectiveActionService from '../../../../../caCauseCorrectiveAction/caCauseCorrectiveAction.svc';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caCauseCorrectiveAction/caCauseCorrectiveAction.html!text';
import controller from '../../../../../caCauseCorrectiveAction/caCauseCorrectiveAction.controller';

let caTypeUiConfigCaCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};
let caCauseCorrectiveAction = angular.module('caTypeUiConfigCaCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypeuiconfig.cacausecorrectiveaction', {
                url: '/cacausecorrectiveaction',
                template: '<cacausecorrectiveaction></cacausecorrectiveaction>'
            });
    })
.directive('catypeuiconfigcacausecorrectiveaction', caTypeUiConfigCaCauseCorrectiveActionComponent)
.factory('caCauseCorrectiveActionService', caCauseCorrectiveActionService.factory);

export default caCauseCorrectiveAction;