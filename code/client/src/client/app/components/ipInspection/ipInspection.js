'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipInspectionComponent from './ipInspection.component';

let ipInspectionModule = angular.module('ipInspection', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('ipInspection', {
                url: '/ipInspection',
                template: '<ipInspection></ipInspection>'
            });
    })
.directive('ipInspection', ipInspectionComponent);

export default ipInspectionModule;
