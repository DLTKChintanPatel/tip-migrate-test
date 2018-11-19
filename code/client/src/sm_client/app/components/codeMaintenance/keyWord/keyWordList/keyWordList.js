// LINT_TAG 9ADFDC321976CCBBC1F0300746A96C575BE6FFC77E1FAC4280D581E19BCB001B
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