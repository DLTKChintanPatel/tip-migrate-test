// LINT_TAG 9C70C6111AF9B377E04F887354F2131109883FC26BFFDECA80CDED4931A3C283
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caListComponent from './caList.component';
import caListService from './caList.svc';

let caList = angular.module('caList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.calist', {
                url: '/calist',
                template: '<calist></calist>',
                params: {data: null}
            });
    })
.directive('calist', caListComponent)
.factory('caListService', caListService.factory);

export default caList;