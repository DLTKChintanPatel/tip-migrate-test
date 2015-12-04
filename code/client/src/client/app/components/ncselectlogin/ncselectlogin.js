'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncselectloginComponent from './ncselectlogin.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncselectloginModule = angular.module('ncselectlogin', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncselectlogin', {
                url: '/ncselectlogin',
                template: '<ncselectlogin></ncselectlogin>'
            });
    })
.directive('ncselectlogin', ncselectloginComponent);

export default ncselectloginModule;
