'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import sourceListComponent from './sourceList.component';
import sourceListService from './sourceList.svc';

let sourceList = angular.module('sourceList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sourceinspection.sourcelist', {
                url: '/sourcelist',
                template: '<sourcelist></sourcelist>'
            });
    })
.directive('sourcelist', sourceListComponent)
.factory('sourceListService', sourceListService.factory);

export default sourceList;