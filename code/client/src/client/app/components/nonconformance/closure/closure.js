'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import closureComponent from './closure.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let closureModule = angular.module('closure', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.closure', {
                url: '/closure',
                template: '<closure></closure>'
            });
    })
.directive('closure', closureComponent);

export default closureModule;
