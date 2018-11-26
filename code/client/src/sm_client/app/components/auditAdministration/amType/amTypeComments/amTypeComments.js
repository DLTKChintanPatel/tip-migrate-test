// LINT_TAG BA00EAE9FC62A409A616355B35D539090B8A4A6E6E694F86513E13840EC08705
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCommentsComponent from './amTypeComments.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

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
