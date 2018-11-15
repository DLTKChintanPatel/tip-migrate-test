// LINT_TAG AAE266D30F16CFB027DB1E6ED7C11EE9D68426CD6B4001EF2BA336067575ED9B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../../grid/grid';
import caClosureService from '../../../../../caClosure/caClosure.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caClosure/caClosure.html!text';
import controller from '../../../../../caClosure/caClosure.controller';

let caTypeUiConfigCaClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};
let caClosure = angular.module('caTypeUiConfigCaClosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypeuiconfig.caclosure', {
                url: '/caclosure',
                template: '<caclosure></caclosure>'
            });
    })
.directive('catypeuiconfigcaclosure', caTypeUiConfigCaClosureComponent)
.factory('caClosureService', caClosureService.factory);

export default caClosure;