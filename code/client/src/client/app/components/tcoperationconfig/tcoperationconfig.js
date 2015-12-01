'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcoperationconfigComponent from './tcoperationconfig.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let tcoperationconfigModule = angular.module('tcoperationconfig', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('tcoperationconfig', {
                url: '/tcoperationconfig',
                template: '<tcoperationconfig></tcoperationconfig>'
            });
    })
.directive('tcoperationconfig', tcoperationconfigComponent);

export default tcoperationconfigModule;
