// LINT_TAG D8CF348E378E1265A62F1062D7CDB2FA0CA2D445EC0C9735748E1F00F6FD07AD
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