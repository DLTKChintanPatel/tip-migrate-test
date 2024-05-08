'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import ipInspectionListComponent from './ipinspectionlist.component';
import ipInspectionListService from './ipInspectionList.svc';
import Grid from '../../grid/grid';

let ipInspectionListModule = angular.module('ipinspectionlist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection.ipinspectionlist', {
                url: '/ipinspectionlist',
                template: '<ipinspectionlist></ipinspectionlist>'
            });
    })
    .directive('ipinspectionlist', ipInspectionListComponent)
    .factory('ipInspectionListService', ipInspectionListService.factory);

export default ipInspectionListModule;
