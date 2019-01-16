// LINT_TAG BDDD8FAF6BA41FB02DF018048328AF3D376494CD81A91B2C514D09F1BAB2CFD8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmHeaderPageListComponent from './dmHeaderPageList.component';
import dmHeaderPageListService from './dmHeaderPageList.svc';

let dmHeaderPageList = angular.module('dmHeaderPageList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagelist', {
                url: '/dmheaderpagelist',
                template: '<dmheaderpagelist></dmheaderpagelist>'
            });
    })
.directive('dmheaderpagelist', dmHeaderPageListComponent)
.factory('dmHeaderPageListService', dmHeaderPageListService.factory);

export default dmHeaderPageList;