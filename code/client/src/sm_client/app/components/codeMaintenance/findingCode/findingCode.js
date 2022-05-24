// LINT_TAG 7BFBE2E0972FECAD66FEE312C47CF2F36F696E2211C38557D6E29CF13443FA4E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import findingCodeComponent from './findingCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import findingCodeQuery from './findingCodeQuery/findingCodeQuery';
import findingCodeList from './findingCodeList/findingCodeList';
import findingCodeFormView from './findingCodeFormView/findingCodeFormView';
import findingCodeService from './findingCode.svc';
import findingCodeDomain from './findingCode.domain';

import 'angular-ui-sortable';

let findingCode = angular.module('findingCode', [
    'ui.router',
    'ui.bootstrap',
    findingCodeQuery.name,
    findingCodeList.name,
    findingCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.findingcode', {
                abstract: true,
                url: '/findingcode',
                template: '<findingcode></findingcode>'
            });
    })
.directive('findingcode', findingCodeComponent)
.factory('findingCodeDomain', findingCodeDomain.factory)
.factory('findingCodeService', findingCodeService.factory)
export default findingCode;