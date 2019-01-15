// LINT_TAG F5A661FFAF1895F93C4B38A41EAC73A33AEB0BF856B34B0FACE2A7133C629BC7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmHeaderPageComponent from './dmHeaderPage.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmHeaderPageService from './dmHeaderPage.svc';
import dmHeaderPageQuery from './dmHeaderPageQuery/dmHeaderPageQuery';
import dmHeaderPageList from './dmHeaderPageList/dmHeaderPageList';
import dmHeaderPageFormView from './dmHeaderPageFormView/dmHeaderPageFormView';
import dmHeaderPageDomain from './dmHeaderPage.domain';

import 'angular-ui-sortable';

let dmHeaderPage = angular.module('app.dmheaderpage', [
    'ui.router',
    'ui.bootstrap',
    dmHeaderPageQuery.name,
    dmHeaderPageList.name,
    dmHeaderPageFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage', {
                abstract: false,
                url: '/dmheaderpage',
                params: {
                    accessType: null,
                },
                template: '<dmheaderpage></dmheaderpage>'
            });
    })
.directive('dmheaderpage', dmHeaderPageComponent)
.factory('dmheaderpagedomain', dmHeaderPageDomain.factory)
.factory('dmheaderpageservice', dmHeaderPageService.factory)
export default dmHeaderPage;