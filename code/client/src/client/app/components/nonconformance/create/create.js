'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import createComponent from './create.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let createModule = angular.module('create', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.create', {
                url: '/create',
                template: '<create></create>'
            });
    })
.directive('create', createComponent);

export default createModule;
