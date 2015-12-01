'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import taskPlanComponent from './taskPlan.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let taskPlanModule = angular.module('taskPlan', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.taskplan', {
                url: '/taskplan',
                template: '<taskplan></taskplan>'
            });
    })
.directive('taskplan', taskPlanComponent);

export default taskPlanModule;
