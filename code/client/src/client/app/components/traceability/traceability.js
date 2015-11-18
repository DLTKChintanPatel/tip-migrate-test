'use strict';
import angular from 'angular';
import 'angular-ui-router';
import traceabilityComponent from './traceability.component';

let traceabilityModule = angular.module('traceability', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('traceability', {
                url: '/traceability',
                template: '<traceability></traceability>'
            });
    })
.directive('traceability', traceabilityComponent);

export default traceabilityModule;
