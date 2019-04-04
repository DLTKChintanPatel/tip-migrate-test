// LINT_TAG 86CF4151E97CEF12D7AEF935C9E31D18EDC663FDD98B7C4567CCBB48528619AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import gageRRAnalysisListComponent from './gageRRAnalysisList.component';
import gageRRAnalysisListService from './gageRRAnalysisList.svc';

let gageRRAnalysisList = angular.module('gageRRAnalysisList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gagerranalysis.gagerranalysislist', {
                url: '/gagerranalysislist',
                template: '<gagerranalysislist></gagerranalysislist>',
            });
    })
.directive('gagerranalysislist', gageRRAnalysisListComponent)
.factory('gageRRAnalysisListService', gageRRAnalysisListService.factory);

export default gageRRAnalysisList;