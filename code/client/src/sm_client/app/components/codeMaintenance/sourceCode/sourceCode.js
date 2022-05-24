// LINT_TAG 137CDC73BDE5FFBC3B7C5E66B3264293E0F5518FF8B1AFE334F6179D8B38EF07
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sourceCodeComponent from './sourceCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sourceCodeQuery from './sourceCodeQuery/sourceCodeQuery';
import sourceCodeList from './sourceCodeList/sourceCodeList';
import sourceCodeFormView from './sourceCodeFormView/sourceCodeFormView';
import sourceCodeService from './sourceCode.svc';
import sourceCodeDomain from './sourceCode.domain';

import 'angular-ui-sortable';

let sourceCode = angular.module('sourceCode', [
    'ui.router',
    'ui.bootstrap',
    sourceCodeQuery.name,
    sourceCodeList.name,
    sourceCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode', {
                abstract: true,
                url: '/sourcecode',
                template: '<sourcecode></sourcecode>'
            });
    })
.directive('sourcecode', sourceCodeComponent)
.factory('sourceCodeDomain', sourceCodeDomain.factory)
.factory('sourceCodeService', sourceCodeService.factory)
export default sourceCode;