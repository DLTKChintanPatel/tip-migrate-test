'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipinspectiondetailComponent from './ipinspectiondetail.component';

let ipinspectiondetailModule = angular.module('ipinspectiondetail', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('ipinspectiondetail', {
                url: '/ipinspectiondetail',
                template: '<ipinspectiondetail></ipinspectiondetail>'
            });
    })
.directive('ipinspectiondetail', ipinspectiondetailComponent);

export default ipinspectiondetailModule;
