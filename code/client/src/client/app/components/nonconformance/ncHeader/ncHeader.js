'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncHeaderComponent from './ncHeader.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncHeaderModule = angular.module('ncHeader', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncheader', {
                url: '/ncheader',
                template: '<ncheader></ncheader>',
                params: {
                    ncCreateObj : null
                }
            });
    })
.directive('ncheader', ncHeaderComponent);

export default ncHeaderModule;

