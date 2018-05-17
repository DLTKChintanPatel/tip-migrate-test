'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncTypeListService from './ncTypeList.svc';
import ncTypeListComponent from './ncTypeList.component';

let ncTypeList = angular.module('ncTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nctypelist', {
                url: '/nctypelist',
                template: '<nctypelist></nctypelist>'
            });
    })
.directive('nctypelist', ncTypeListComponent)
.factory('ncTypeListService', ncTypeListService.factory);

export default ncTypeList;
