'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmJobTypeListComponent from './tmJobTypeList.component';
import tmJobTypeListService from './tmJobTypeList.svc';

let tmJobTypeList = angular.module('tmJobTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype.tmjobtypelist', {
                url: '/tmjobtypelist',
                template: '<tmjobtypelist></tmjobtypelist>'
            });
    })
.directive('tmjobtypelist', tmJobTypeListComponent)
.factory('tmJobTypeListService', tmJobTypeListService.factory);

export default tmJobTypeList;