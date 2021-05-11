// LINT_TAG B7C1615502551558C6FAB98D8C40FC070F247EFC47A2F522A7E8F6115A0C5535
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import rskFollowUpService from '../../../../../rskFollowUp/rskFollowUp.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../rskFollowUp/rskFollowUp.html!text';
import controller from '../../../../../rskFollowUp/rskFollowUp.controller';

let RskTypeUiConfigrskFollowUpComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let rskFollowUp = angular.module('RskTypeUiConfigrskFollowUp', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.RskType.RskTypeuiconfig.rskFollowUp', {
                url: '/rskFollowUp',
                template: '<rskFollowUp></rskFollowUp>'
            });
    })
.directive('RskTypeuiconfigrskFollowUp', RskTypeUiConfigrskFollowUpComponent)
.factory('rskFollowUpService', rskFollowUpService.factory);

export default rskFollowUp;