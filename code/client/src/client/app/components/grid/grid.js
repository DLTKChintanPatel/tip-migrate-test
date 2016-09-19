'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import gridComponent from './grid.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let gridModule = angular.module('grid', [
    'ui.router', 'ui.bootstrap', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.grid', {
                url: '/grid',
                template: '<grid></grid>'
            });
    })
    .directive('tipgrid', gridComponent);

export default gridModule;