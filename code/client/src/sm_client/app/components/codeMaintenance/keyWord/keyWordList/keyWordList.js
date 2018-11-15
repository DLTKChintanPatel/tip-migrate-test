// LINT_TAG 612F03A59940798F12DEE372CF1A55FF3119B1999A0295E8F708B398BE3996A7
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