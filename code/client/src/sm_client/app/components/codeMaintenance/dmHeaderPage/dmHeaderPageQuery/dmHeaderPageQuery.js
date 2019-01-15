// LINT_TAG 88573286570C6A5996D27EC7AC1E599764C6AA989D955EF03FCF7FDA85E89102
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmHeaderPageQueryComponent from './dmHeaderPageQuery.component';
import dmHeaderPageQueryService from './dmHeaderPageQuery.svc';

let dmHeaderPageQuery = angular.module('dmHeaderPageQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagequery', {
                url: '/dmheaderpagequery',
                template: '<dmheaderpagequery></dmheaderpagequery>'
            });
    })
.directive('dmheaderpagequery', dmHeaderPageQueryComponent)
.factory('dmHeaderPageQueryService', dmHeaderPageQueryService.factory);

export default dmHeaderPageQuery;