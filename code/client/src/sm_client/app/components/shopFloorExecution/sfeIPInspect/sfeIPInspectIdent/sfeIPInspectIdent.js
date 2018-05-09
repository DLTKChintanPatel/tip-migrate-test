'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipInspectIdentService from '../../../ipInspect/ipInspectIdent/ipInspectIdent.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import ProgramFindForm from '../../../common/programFindForm/programFindForm.controller';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm.controller';


import controller from '../../../ipInspect/ipInspectIdent/ipInspectIdent.controller';
import template from '../../../ipInspect/ipInspectIdent/ipInspectIdent.html!text';

let ipInspectIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};


let ipInspectIdent = angular.module('sfeipinspectident', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'programfindform', 'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectident', {
                url: '/sfeipinspectident',
                template: '<sfeipinspectident></sfeipinspectident>'
            });
    })
.directive('sfeipinspectident', ipInspectIdentComponent)
.factory('ipInspectIdentService', ipInspectIdentService.factory);

export default ipInspectIdent;