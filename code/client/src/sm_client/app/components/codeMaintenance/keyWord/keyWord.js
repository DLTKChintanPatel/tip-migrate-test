// LINT_TAG 8DA68A3715FC07D958975035FC1BD6E049DBE09284CF64DE06F6A2B95E541F2C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import keyWordComponent from './keyWord.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import keyWordService from './keyWord.svc';
import keyWordQuery from './keyWordQuery/keyWordQuery';
import keyWordList from './keyWordList/keyWordList';
import keyWordDomain from './keyWord.domain';

import 'angular-ui-sortable';

let keyWord = angular.module('app.keyword', [
    'ui.router',
    'ui.bootstrap',
    keyWordQuery.name,
    keyWordList.name,
    // keyWordFormView.name,
    // ncLoginIdRelation.name,
    // amLoginIdRelation.name,
    // caLoginIdRelation.name,
    // chLoginIdRelation.name,
    // dmLoginIdRelation.name,
    // tmLoginIdRelation.name,
    // apprGrpRelationOverview.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword', {
                abstract: true,
                url: '/keyword',
                template: '<keyword></keyword>'
            });
    })
.directive('keyword', keyWordComponent)
.factory('keyworddomain', keyWordDomain.factory)
.factory('keywordservice', keyWordService.factory);
export default keyWord;