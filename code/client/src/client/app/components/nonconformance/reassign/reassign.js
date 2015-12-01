'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import reassignComponent from './reassign.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let reassignModule = angular.module('reassign', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.reassign', {
                url: '/reassign',
                template: '<reassign></reassign>'
            });
    })
.directive('reassign', reassignComponent);

export default reassignModule;
