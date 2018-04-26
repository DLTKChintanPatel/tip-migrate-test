'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipInspectIdentService from '../../../ipInspect/ipInspectIdent/ipInspectIdent.svc';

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
	'ui.router','dx','ngSanitize','app.common', 'grid'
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