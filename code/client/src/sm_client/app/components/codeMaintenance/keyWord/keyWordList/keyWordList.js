// LINT_TAG AE1DBF43F82A489A784703E2BD2DCCA53D1CB5AF43FD66C4F3CD7F1136A292EC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import keyWordListComponent from './keyWordList.component';
import keyWordListService from './keyWordList.svc';

let keyWordList = angular.module('keyWordList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordlist', {
                url: '/keywordlist',
                template: '<keywordlist></keywordlist>'
            });
    })
.directive('keywordlist', keyWordListComponent)
.factory('keyWordListService', keyWordListService.factory);

export default keyWordList;