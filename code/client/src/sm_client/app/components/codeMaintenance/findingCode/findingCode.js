// LINT_TAG C8234C22E116451677E01FDCA17F1490B80CB50B3F919281C2E1D47A21F9318
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import findingCodeComponent from './findingCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
            .state('app.findingcode', {
                abstract: true,
                url: '/findingcode',
                template: '<findingcode></findingcode>'
            });
    })
.directive('findingcode', findingCodeComponent)
.factory('findingCodeDomain', findingCodeDomain.factory)
.factory('findingCodeService', findingCodeService.factory)
export default findingCode;