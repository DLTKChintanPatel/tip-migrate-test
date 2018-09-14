// LINT_TAG 32EB96D43B3E89AF1ED75D6A501D9877F7143258F70580FB8E58D5792BA021D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dispositionCodeComponent from './dispositionCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dispositionCodeService from './dispositionCode.svc';
import dispositionCodeQuery from './dispositionCodeQuery/dispositionCodeQuery';
import dispositionCodeList from './dispositionCodeList/dispositionCodeList';
import dispositionCodeFormView from './dispositionCodeFormView/dispositionCodeFormView';
import dispositionCodeDomain from './dispositionCode.domain';

import 'angular-ui-sortable';

let dispositionCode = angular.module('dispositioncode', [
    'ui.router',
    'ui.bootstrap',
    dispositionCodeQuery.name,
    dispositionCodeList.name,
    dispositionCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode', {
                abstract: false,
                url: '/dispositioncode',
                params: {
                    accessType: null,
                },
                template: '<dispositioncode></dispositioncode>'
            });
    })
.directive('dispositioncode', dispositionCodeComponent)
.factory('dispositioncodedomain', dispositionCodeDomain.factory)
.factory('dispositioncodeservice', dispositionCodeService.factory)
export default dispositionCode;