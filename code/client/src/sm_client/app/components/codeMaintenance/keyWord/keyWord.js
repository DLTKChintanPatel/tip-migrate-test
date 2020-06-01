// LINT_TAG 859D77B3D25384C09E83DB82702C2DE75DB09DCC764A0F3C256762C93D7FBD3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import keywordComponent from './keyword.component';
import 'angular-sanitize';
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
                "abstract": true,
                "url":      '/keyword',
                "params":   {
                    "accessType": null,
                },
                "template": '<keyword></keyword>'
            });
    })
    .directive('keyword', keywordComponent)
    .factory('keywordDomain', keywordDomain.factory)
    .factory('keywordService', keywordService.factory);
export default keyword;