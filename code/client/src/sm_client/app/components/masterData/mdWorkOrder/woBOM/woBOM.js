'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woBOMComponent from './woBOM.component';
import woBOMService from './woBOM.svc';

let woBOM = angular.module('woBOM', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.wobom', {
                url: '/wobom',
                template: '<wobom></wobom>'
            });
    })
.directive('wobom', woBOMComponent)
.factory('woBOMService', woBOMService.factory);

export default woBOM;