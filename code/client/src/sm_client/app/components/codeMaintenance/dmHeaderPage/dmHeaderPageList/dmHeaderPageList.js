// LINT_TAG 37CA5F6A02FAEF29E54F921AE927F87A5CEBD505ED38DFC145F947E56DBE1BA1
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