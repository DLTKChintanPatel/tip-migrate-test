// LINT_TAG 2869E25F797577710E213F9F8B01DE35750D744EB8B68686D89D7F79E88F8529
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import causeCodeComponent from './causeCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import causeCodeService from './causeCode.svc';
import causeCodeQuery from './causeCodeQuery/causeCodeQuery';
import causeCodeList from './causeCodeList/causeCodeList';
import causeCodeFormView from './causeCodeFormView/causeCodeFormView';
import causeCodeDomain from './causeCode.domain';

import 'angular-ui-sortable';

let causeCode = angular.module('causecode', [
    'ui.router',
    'ui.bootstrap',
    causeCodeQuery.name,
    causeCodeList.name,
    causeCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode', {
                abstract: false,
                url: '/causecode',
                params: {
                    accessType: null,
                },
                template: '<causecode></causecode>'
            });
    })
.directive('causecode', causeCodeComponent)
.factory('causecodedomain', causeCodeDomain.factory)
.factory('causecodeservice', causeCodeService.factory)
export default causeCode;