'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import ncCauseCorrectiveActionComponent from './ncCauseCorrectiveAction.component';
import ncCauseCorrectiveActionService from '../../../nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.controller';
import template from './sfeNcCauseCorrectiveAction.html!text';


let ncCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncCauseCorrectiveAction = angular.module('sfeNcCauseCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction', {
                url: '/sfenccausecorrectiveaction',
                template: '<sfenccausecorrectiveaction></sfenccausecorrectiveaction>'
            });
    })
.directive('sfenccausecorrectiveaction', ncCauseCorrectiveActionComponent)
.factory('ncCauseCorrectiveActionService', ncCauseCorrectiveActionService.factory);

export default ncCauseCorrectiveAction;
// export default ncCauseCorrectiveActionComponent;