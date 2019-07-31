// LINT_TAG 6694653D5FC523D5DD524D9C8AF692EFCB484A80F1847E84F468CACDA3C51489
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncListService from './ncList.svc';
import ncListComponent from './ncList.component';

let ncList = angular.module('ncList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                "url":      '/nclist',
                "template": '<nclist></nclist>',
                "params":   { "data": null }
            });
    })
    .directive('nclist', ncListComponent)
    .factory('ncListService', [ '$compile', ncListService.factory ]);

export default ncList;
