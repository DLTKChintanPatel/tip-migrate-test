'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
// import ncActionHistoryComponent from '../../../nonconformance/ncActionHistory.component';
import ncActionHistoryService from '../../../nonconformance/ncActionHistory/ncActionHistory.svc';
// merged in from .component.js
import template from '../../../nonconformance/ncActionHistory/ncActionHistory.html-modified.js';
import controller from '../../../nonconformance/ncActionHistory/ncActionHistory.controller';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';

let ncActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncActionHistory = angular.module('sfeNcActionHistory', [
    'ui.router','dx','ngSanitize','app.common','grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencactionhistory', {
                url: '/sfencactionhistory',
                template: '<sfencactionhistory></sfencactionhistory>',
            });
    })
.directive('sfencactionhistory', ncActionHistoryComponent)
.factory('ncActionHistoryService', ncActionHistoryService.factory);

export default ncActionHistory;