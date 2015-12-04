'use strict';
import angular from 'angular';
import 'angular-ui-router';
import nccreateComponent from './nccreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let nccreateModule = angular.module('nccreate', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nccreate', {
                url: '/nccreate',
                template: '<nccreate></nccreate>'
            });
    })
.directive('nccreate', nccreateComponent);

export default nccreateModule;
