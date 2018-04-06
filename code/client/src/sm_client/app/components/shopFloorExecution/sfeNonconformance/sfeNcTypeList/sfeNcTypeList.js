'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
// import ncTypeListComponent from '../../../nonconformance/ncTypeList/ncTypeList.component';
import ncTypeListService from '../../../nonconformance/ncTypeList/ncTypeList.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncTypeList/ncTypeList.controller';
import template from './sfeNcTypeList.html!text';

let ncTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncTypeList = angular.module('sfeNcTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfenctypelist', {
                url: '/sfenctypelist',
                template: '<sfenctypelist></sfenctypelist>'
            });
    })
.directive('sfenctypelist', ncTypeListComponent)
.factory('ncTypeListService', ncTypeListService.factory);

export default ncTypeList;
// export default ncTypeListComponent;