// LINT_TAG 7D4B3494C33E3DFE3217D3F47662310CF8537DEFBAFD2CFE3A44C6E1BCD724D9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../../grid/grid';
import caFollowUpService from '../../../../../caFollowUp/caFollowUp.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caFollowUp/caFollowUp.html!text';
import controller from '../../../../../caFollowUp/caFollowUp.controller';

let caTypeUiConfigCaFollowUpComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let caFollowUp = angular.module('caTypeUiConfigCaFollowUp', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypeuiconfig.cafollowup', {
                url: '/cafollowup',
                template: '<cafollowup></cafollowup>'
            });
    })
.directive('catypeuiconfigcafollowup', caTypeUiConfigCaFollowUpComponent)
.factory('caFollowUpService', caFollowUpService.factory);

export default caFollowUp;