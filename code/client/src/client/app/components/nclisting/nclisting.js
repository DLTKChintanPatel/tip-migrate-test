'use strict';
import angular from 'angular';
import 'angular-ui-router';
import nclistingComponent from './nclisting.component';

let nclistingModule = angular.module('nclisting', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nclisting', {
                url: '/nclisting',
                template: '<nclisting></nclisting>'
            });
    })
.directive('nclisting', nclistingComponent);

export default nclistingModule;
