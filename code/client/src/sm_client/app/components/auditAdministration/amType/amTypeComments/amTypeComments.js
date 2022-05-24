// LINT_TAG 451EA395CE644BA9D67FEE0803A021D4FD4702877687642AA58BAC55A4DE0893
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCommentsComponent from './amTypeComments.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeCommentsModule = angular.module('app.amtype.amtypecomments', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypecomments', {
                url: '/amtypecomments',
                template: '<amtypecomments></amtypecomments>'
            });
    })
.directive('amtypecomments', amTypeCommentsComponent);

export default amTypeCommentsModule;
