// LINT_TAG A6A1D7F7A92409479AAB07094D27EFD5D0915BF07C40CC4D6D4EA09A8207F7F6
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