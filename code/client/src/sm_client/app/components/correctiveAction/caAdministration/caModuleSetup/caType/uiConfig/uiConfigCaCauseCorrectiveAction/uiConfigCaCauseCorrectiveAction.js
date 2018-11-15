// LINT_TAG 4ED7B79896BC761E3591E913A3858A0D627815145DDE733D3032E00B04FCADDA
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