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
.directive('traceability', traceabilityComponent)
.filter('startFrom', function() {
    return function(input, start) {
        start = +start; //parse to int
        return input.slice(start);
    }
});

export default traceabilityModule;
