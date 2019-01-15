// LINT_TAG B4BB748DE4ADD480E5F7AF628E91DA5AB0C8BAF615B0308617219B85FA53734C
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