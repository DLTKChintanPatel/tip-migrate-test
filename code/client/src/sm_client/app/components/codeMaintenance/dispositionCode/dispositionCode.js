// LINT_TAG E0E3A280D63C0EA7852AB424AB5A6CA56CA3BD2ED150515E3D3F08A33DF5B0B7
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