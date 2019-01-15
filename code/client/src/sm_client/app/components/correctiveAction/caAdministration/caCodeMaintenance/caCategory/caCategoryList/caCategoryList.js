// LINT_TAG 822B87C21A0E5D6C4CCD9DC178FC9D7D15BCB18ADC9E30F682BD6C6C25824E53
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../grid/grid';
import caCategoryListComponent from './caCategoryList.component';
import caCategoryListService from './caCategoryList.svc';

let caCategoryList = angular.module('caCategoryList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cacategory.cacategorylist', {
                url: '/cacategorylist',
                template: '<cacategorylist></cacategorylist>'
            });
    })
.directive('cacategorylist', caCategoryListComponent)
.factory('caCategoryListService', caCategoryListService.factory);

export default caCategoryList;