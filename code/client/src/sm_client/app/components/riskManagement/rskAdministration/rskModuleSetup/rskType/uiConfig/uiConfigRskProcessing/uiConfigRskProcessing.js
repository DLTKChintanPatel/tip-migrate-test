// LINT_TAG B3C8063469357E54D3C2DAAF36A4CE3DC9EA3B499BAB35A62581C7A063E4C84C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import rskProcessingService from '../../../../../rskProcessing/rskProcessing.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../rskProcessing/rskProcessing.html!text';
import controller from '../../../../../rskProcessing/rskProcessing.controller';

let rskTypeUiConfigrskProcessingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let rskProcessing = angular.module('rskTypeUiConfigrskProcessing', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskprocessing', {
                url: '/rskprocessing',
                template: '<rskprocessing></rskprocessing>'
            });
    })
.directive('rsktypeuiconfigrskProcessing', rskTypeUiConfigrskProcessingComponent)
.factory('rskProcessingService', rskProcessingService.factory);

export default rskProcessing;