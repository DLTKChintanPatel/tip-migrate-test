// LINT_TAG E985E1AB3E8C579A9C9C04B7BC764B2F5DB5E5BEC738BF16EF677A684E38E28B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import rskCosureService from '../../../../../rskCosure/rskCosure.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../rskCosure/rskCosure.html!text';
import controller from '../../../../../rskCosure/rskCosure.controller';

let rskTypeUiConfigRskClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};
let rskCosure = angular.module('rskTypeUiConfigRskClosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskclosure', {
                url: '/rskclosure',
                template: '<rskclosure></rskclosure>'
            });
    })
.directive('rsktypeuiconfigrskclosure', rskTypeUiConfigRskClosureComponent)
.factory('rskCosureService', rskCosureService.factory);

export default rskCosure;