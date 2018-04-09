'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import ncClosureComponent from './ncClosure.component';
import ncClosureService from '../../../nonconformance/ncClosure/ncClosure.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncClosure/ncClosure.controller';
import template from '../../../nonconformance/ncClosure/ncClosure.html!text';

let ncClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncClosure = angular.module('sfeNcClosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencclosure', {
                url: '/sfencclosure',
                template: '<sfencclosure></sfencclosure>'
            });
    })
.directive('sfencclosure', ncClosureComponent)
.factory('ncClosureService', ncClosureService.factory);

export default ncClosure;
// export default ncClosureComponent;