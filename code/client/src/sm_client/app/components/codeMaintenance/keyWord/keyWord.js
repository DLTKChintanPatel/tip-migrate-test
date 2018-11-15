// LINT_TAG 9718C3D23688058BC326D0F37721E12B5C3D5D89B74FC7F35AD7E6CAEDF8FDCD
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