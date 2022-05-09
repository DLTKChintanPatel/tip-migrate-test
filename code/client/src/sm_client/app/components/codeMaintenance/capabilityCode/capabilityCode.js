// LINT_TAG CBC9F35AC3EAFD4DE65C4FB16FC6D397AE90096B1F80858DC9869502916EF7DA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import capabilityCodeComponent from './capabilityCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import capabilityCodeService from './capabilityCode.svc';
import capabilityCodeQuery from './capabilityCodeQuery/capabilityCodeQuery';
import capabilityCodeList from './capabilityCodeList/capabilityCodeList';
import capabilityCodeFormView from './capabilityCodeFormView/capabilityCodeFormView';
import capabilityCodeDomain from './capabilityCode.domain';

import 'angular-ui-sortable';

let capabilityCode = angular.module('capabilitycode', [
    'ui.router',
    'ui.bootstrap',
    capabilityCodeQuery.name,
    capabilityCodeList.name,
    capabilityCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.capabilitycode', {
                "abstract": false,
                "url":      '/capabilitycode',
                "params":   {
                    "accessType": null,
                },
                "template": '<capabilitycode></capabilitycode>'
            });
    })
    .directive('capabilitycode', capabilityCodeComponent)
    .factory('capabilitycodedomain', capabilityCodeDomain.factory)
    .factory('capabilitycodeservice', capabilityCodeService.factory);
export default capabilityCode;