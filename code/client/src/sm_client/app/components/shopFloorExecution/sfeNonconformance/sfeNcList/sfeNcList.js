'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
// import ncListComponent from './ncList.component';
import ncListService from '../../../nonconformance/ncList/ncList.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncList/ncList.controller';
import template from '../../../nonconformance/ncList/ncList.html!text';

let ncListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncList = angular.module('sfeNcList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfenclist', {
                url: '/sfenclist',
                template: '<sfenclist></sfenclist>'
            });
    })
.directive('sfenclist', ncListComponent)
.factory('ncListService', ncListService.factory);

export default ncList;
// export default ncListComponent;
