// LINT_TAG 97B2720BB5075B2BB833C997F06EC01F6C2289327EE9674BC9936297B60AB966
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import keywordComponent from './keyword.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import keywordQuery from './keywordQuery/keywordQuery';
import keywordList from './keywordList/keywordList';
import keywordFormView from './keywordFormView/keywordFormView';
import keywordService from './keyword.svc';
import keywordDomain from './keyword.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let keyword = angular.module('app.keyword', [
    'ui.router',
    'ui.bootstrap',
    keywordQuery.name,
    keywordList.name,
    keywordFormView.name,
    messageDialogBox.name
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
.directive('keyword', keywordComponent)
.factory('keywordDomain', keywordDomain.factory)
.factory('keywordService', keywordService.factory)
export default keyword;