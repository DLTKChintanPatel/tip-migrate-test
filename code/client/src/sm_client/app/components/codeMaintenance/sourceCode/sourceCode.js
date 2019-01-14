// LINT_TAG 8F87EF93ECB453A1DFAD0A014C5E466635D8436830111A5015ADAC9A9DC05F26
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sourceCodeComponent from './sourceCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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