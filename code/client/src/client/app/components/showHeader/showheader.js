'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

import showHeaderComponent from './showHeader.component';

let showHeaderModule = angular.module('showHeader', [
	'ui.router','dx','ngSanitize'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('showHeader', {
                url: '/showHeader',
                template: '<showHeader></showHeader>'
            });
    })
.directive('showHeader', showHeaderComponent);

export default showHeaderModule;
