'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import headerComponent from './header.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let headerModule = angular.module('header', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.header', {
                url: '/header',
                template: '<header></header>'
            });
    })
.directive('header', headerComponent);

export default headerModule;
