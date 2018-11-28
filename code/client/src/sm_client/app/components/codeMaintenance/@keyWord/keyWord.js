// LINT_TAG C716E0B967628E367683ABB5AEE78FD11526D71AD05DF8C5F001C90D6F80580C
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
import keyWordFormView from './keyWordFormView/keyWordFormView';
import keyWordDomain from './keyWord.domain';

import 'angular-ui-sortable';

let keyWord = angular.module('app.keyword', [
    'ui.router',
    'ui.bootstrap',
    keyWordQuery.name,
    keyWordList.name,
    keyWordFormView.name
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