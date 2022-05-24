// LINT_TAG 89C93C4B6974A96D4C984368A9682FD90D5495266860AE4E74783CD3F8F9E2A9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import supplierTypeComponent from './supplierType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierTypeService from './supplierType.svc';
import supplierTypeQuery from './supplierTypeQuery/supplierTypeQuery';
import supplierTypeList from './supplierTypeList/supplierTypeList';
import supplierTypeFormView from './supplierTypeFormView/supplierTypeFormView';
import supplierTypeDomain from './supplierType.domain';

import 'angular-ui-sortable';

let supplierType = angular.module('suppliertype', [
    'ui.router',
    'ui.bootstrap',
    supplierTypeQuery.name,
    supplierTypeList.name,
    supplierTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.suppliertype', {
                "abstract": false,
                "url":      '/suppliertype',
                "params":   {
                    "accessType": null,
                },
                "template": '<suppliertype></suppliertype>'
            });
    })
    .directive('suppliertype', supplierTypeComponent)
    .factory('suppliertypedomain', supplierTypeDomain.factory)
    .factory('suppliertypeservice', supplierTypeService.factory);
export default supplierType;