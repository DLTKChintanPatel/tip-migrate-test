'use strict';
import angular from 'angular';
import 'angular-ui-router';
import nccriteriaselectComponent from './nccriteriaselect.component';

let nccriteriaselectModule = angular.module('nccriteriaselect', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nccriteriaselect', {
                url: '/nccriteriaselect',
                template: '<nccriteriaselect></nccriteriaselect>'
            });
    })
.directive('nccriteriaselect', nccriteriaselectComponent);

export default nccriteriaselectModule;
