'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import errorComponent from './error.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let errorModule = angular.module('error', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('error', {
                url: '/error',
                template: '<error></error>',
                params: {data: null}
            });
    })
.directive('error', errorComponent);

export default errorModule;
