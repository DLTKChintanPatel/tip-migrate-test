'use strict';
import angular from 'angular';
import 'angular-ui-router';
import iplistingComponent from './iplisting.component';

let iplistingModule = angular.module('iplisting', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('iplisting', {
                url: '/iplisting',
                template: '<iplisting></iplisting>'
            });
    })
.directive('iplisting', iplistingComponent);

export default iplistingModule;
