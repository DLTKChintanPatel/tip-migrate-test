'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipnccriteriaselectComponent from './ipnccriteriaselect.component';

let ipnccriteriaselectModule = angular.module('ipnccriteriaselect', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection.ipnccriteriaselect', {
                url: '/ipnccriteriaselect',
                params: { data: null },       
                template: '<ipnccriteriaselect></ipnccriteriaselect>'
            });
    })
.directive('ipnccriteriaselect', ipnccriteriaselectComponent);

export default ipnccriteriaselectModule;
