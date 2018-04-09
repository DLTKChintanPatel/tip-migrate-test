'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
// import ncTaskPlanComponent from '../../../nonconformance/ncTaskPlan/ncTaskPlan.component';
import ncTaskPlanService from '../../../nonconformance/ncTaskPlan/ncTaskPlan.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncTaskPlan/ncTaskPlan.controller';
import template from '../../../nonconformance/ncTaskPlan/ncTaskPlan.html!text';

let ncTaskPlanComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let ncTaskPlan = angular.module('sfeNcTaskPlan', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfenctaskplan', {
                url: '/sfenctaskplan',
                params: {
                    currentLetter : null,
                    fromState: null,
                    lineNumber : null,
                    recordIsViewOnly: null
                },
                template: '<sfenctaskplan></sfenctaskplan>'
            });
    })
.directive('sfenctaskplan', ncTaskPlanComponent)
.factory('ncTaskPlanService', ncTaskPlanService.factory);

export default ncTaskPlan;
// export default ncTaskPlanComponent;
