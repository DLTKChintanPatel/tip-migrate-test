'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import WaitingComponent from './waiting.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let WaitingModule = angular.module('waiting', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('waiting', {
                url: '/waiting',
                template: '<waiting></waiting>',
                params: {data: null}
            });
    })
.directive('waiting', WaitingComponent);

export default WaitingModule;
