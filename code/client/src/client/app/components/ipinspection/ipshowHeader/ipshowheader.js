'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipshowheaderComponent from './ipshowheader.component';

let ipshowheaderModule = angular.module('ipshowheader', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection.ipshowheader', {
                url: '/ipshowheader',
                params: { data: null },
                template: '<ipshowheader></ipshowheader>'
            });
    })
.directive('ipshowheader', ipshowheaderComponent);

export default ipshowheaderModule;
