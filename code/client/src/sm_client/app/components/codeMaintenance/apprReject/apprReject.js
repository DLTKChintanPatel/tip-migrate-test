// LINT_TAG 95C6B50BD43DE4F897BD7DD2BEA78D4DEBE7E712B7AC8B10AEE34902F9C93A57
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import apprRejectComponent from './apprReject.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apprRejectService from './apprReject.svc';
import apprRejectQuery from './apprRejectQuery/apprRejectQuery';
import apprRejectList from './apprRejectList/apprRejectList';
import apprRejectFormView from './apprRejectFormView/apprRejectFormView';
import apprRejectDomain from './apprReject.domain';

import 'angular-ui-sortable';

let apprReject = angular.module('apprreject', [
    'ui.router',
    'ui.bootstrap',
    apprRejectQuery.name,
    apprRejectList.name,
    apprRejectFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.apprreject', {
                "abstract": false,
                "url":      '/apprreject',
                "params":   {
                    "accessType": null,
                },
                "template": '<apprreject></apprreject>'
            });
    })
    .directive('apprreject', apprRejectComponent)
    .factory('apprrejectdomain', apprRejectDomain.factory)
    .factory('apprrejectservice', apprRejectService.factory);
export default apprReject;