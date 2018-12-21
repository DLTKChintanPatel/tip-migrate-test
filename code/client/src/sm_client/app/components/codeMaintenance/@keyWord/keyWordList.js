// LINT_TAG D44EFDFA9C4A9A465CE6198DFBD5C88778CFC9078F00FF86B34720DE8727A4AA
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