// LINT_TAG BAF550025ACFCA52C957696EB5D31AD3E16F50116469AEEDC7B95022E24C6235
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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