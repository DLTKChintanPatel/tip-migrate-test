'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smListComponent from './smList.component';
import smListService from './smList.svc';

let smList = angular.module('smList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smlist', {
                url: '/smlist',
                template: '<smlist></smlist>'
            });
    })
.directive('smlist', smListComponent)
.factory('smListService', smListService.factory);

export default smList;