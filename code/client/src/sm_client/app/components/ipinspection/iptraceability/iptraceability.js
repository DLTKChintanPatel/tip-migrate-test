'use strict';
import angular from 'angular';
import 'angular-ui-router';
import iptraceabilityComponent from './iptraceability.component';

let iptraceabilityModule = angular.module('iptraceability', [
	  'ui.router'
])
    .config(($stateProvider, $urlRouterProvider) => {
      $urlRouterProvider.otherwise('/');

      $stateProvider
            .state('app.ipinspection.iptraceability', {
              url: '/iptraceability',
              params: { data: null },              
              template: '<iptraceability></iptraceability>'
            });
    })
.directive('iptraceability', iptraceabilityComponent)

export default iptraceabilityModule;
