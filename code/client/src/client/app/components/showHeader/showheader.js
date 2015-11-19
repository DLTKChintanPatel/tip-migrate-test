'use strict';
import angular from 'angular';
import 'angular-ui-router';
import showheaderComponent from './showheader.component';

let showheaderModule = angular.module('showheader', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('showheader', {
                url: '/showheader',
                template: '<showheader></showheader>'
            });
    })
.directive('showheader', showheaderComponent);

export default showheaderModule;
