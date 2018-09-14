// LINT_TAG B4ED656BA52F513AA06B35AFADCCA3AE2A2BADD8E0B1372E183A006AEED6D4B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import correctiveActionCodeComponent from './correctiveActionCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import correctiveActionCodeService from './correctiveActionCode.svc';
import correctiveActionCodeQuery from './correctiveActionCodeQuery/correctiveActionCodeQuery';
import correctiveActionCodeList from './correctiveActionCodeList/correctiveActionCodeList';
import correctiveActionCodeFormView from './correctiveActionCodeFormView/correctiveActionCodeFormView';
import correctiveActionCodeDomain from './correctiveActionCode.domain';

import 'angular-ui-sortable';

let correctiveActionCode = angular.module('correctiveactioncode', [
    'ui.router',
    'ui.bootstrap',
    correctiveActionCodeQuery.name,
    correctiveActionCodeList.name,
    correctiveActionCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode', {
                abstract: false,
                url: '/correctiveactioncode',
                params: {
                    accessType: null,
                },
                template: '<correctiveactioncode></correctiveactioncode>'
            });
    })
.directive('correctiveactioncode', correctiveActionCodeComponent)
.factory('correctiveactioncodedomain', correctiveActionCodeDomain.factory)
.factory('correctiveactioncodeservice', correctiveActionCodeService.factory)
export default correctiveActionCode;