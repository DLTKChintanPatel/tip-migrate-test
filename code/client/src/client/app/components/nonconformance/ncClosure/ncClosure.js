'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncClosureComponent from './ncClosure.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncClosureModule = angular.module('ncClosure', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncclosure', {
                url: '/ncclosure',
                params: { data: null },
                template: '<ncclosure></ncclosure>'
            });
    })
.directive('ncclosure', ncClosureComponent);

export default ncClosureModule;

