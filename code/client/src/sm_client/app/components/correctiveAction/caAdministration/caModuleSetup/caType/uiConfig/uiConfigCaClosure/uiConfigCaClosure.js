// LINT_TAG E985E1AB3E8C579A9C9C04B7BC764B2F5DB5E5BEC738BF16EF677A684E38E28B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import caClosureService from '../../../../../caClosure/caClosure.svc';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caClosure/caClosure.html-modified.js';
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