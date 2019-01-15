// LINT_TAG C3DF26F5D3E79BF1CA79CD64371B4E61A1E5B5BDB9412F8922E6831A28A43E81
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