// LINT_TAG C924969B0CC91727B7054C0EE6279B3BD0412F7404E366C3976B7D63B40613F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../../grid/grid';
import caDiscrepancyService from '../../../../../caDiscrepancy/caDiscrepancy.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caDiscrepancy/caDiscrepancy.html!text';
import controller from '../../../../../caDiscrepancy/caDiscrepancy.controller';

let caTypeUiConfigCaDiscrepancyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let caDiscrepancy = angular.module('caTypeUiConfigCaDiscrepancy', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypeuiconfig.cadiscrepancy', {
                url: '/cadiscrepancy',
                template: '<cadiscrepancy></cadiscrepancy>'
            });
    })
.directive('catypeuiconfigcadiscrepancy', caTypeUiConfigCaDiscrepancyComponent)
.factory('caDiscrepancyService', caDiscrepancyService.factory);

export default caDiscrepancy;