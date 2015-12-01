'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import listComponent from './list.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let listModule = angular.module('list', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.list', {
                url: '/list',
                template: '<list></list>'
            });
    })
.directive('list', listComponent);

export default listModule;
