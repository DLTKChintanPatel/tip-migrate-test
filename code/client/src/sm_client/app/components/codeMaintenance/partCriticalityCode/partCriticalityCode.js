// LINT_TAG 785F70F87A7CF9499D006C9E4387E235B20B39C473EAD74962AE77B6CF7BC7AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partCriticalityCodeComponent from './partCriticalityCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import partCriticalityCodeQuery from './partCriticalityCodeQuery/partCriticalityCodeQuery';
import partCriticalityCodeList from './partCriticalityCodeList/partCriticalityCodeList';
import partCriticalityCodeFormView from './partCriticalityCodeFormView/partCriticalityCodeFormView';
import partCriticalityCodeService from './partCriticalityCode.svc';
import partCriticalityCodeDomain from './partCriticalityCode.domain';

import 'angular-ui-sortable';

let partCriticalityCode = angular.module('partCriticalityCode', [
    'ui.router',
    'ui.bootstrap',
    partCriticalityCodeQuery.name,
    partCriticalityCodeList.name,
    partCriticalityCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.partcriticalitycode', {
                abstract: true,
                url: '/partcriticalitycode',
                template: '<partcriticalitycode></partcriticalitycode>'
            });
    })
.directive('partcriticalitycode', partCriticalityCodeComponent)
.factory('partCriticalityCodeDomain', partCriticalityCodeDomain.factory)
.factory('partCriticalityCodeService', partCriticalityCodeService.factory)
export default partCriticalityCode;