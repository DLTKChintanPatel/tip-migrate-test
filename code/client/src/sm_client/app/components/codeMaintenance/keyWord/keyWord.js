// LINT_TAG B0B16679818F88A459FDBE07B10B5EA86C819709C5AE11E28F684AE97CB620E2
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