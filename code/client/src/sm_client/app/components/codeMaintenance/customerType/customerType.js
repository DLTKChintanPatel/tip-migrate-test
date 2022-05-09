// LINT_TAG F051CDF80A9E0F0DD46902F0CAFD5D0F993AF72A9C1BA2FD2E445685DA761DF4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import customerTypeComponent from './customerType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import customerTypeQuery from './customerTypeQuery/customerTypeQuery';
import customerTypeList from './customerTypeList/customerTypeList';
import customerTypeFormView from './customerTypeFormView/customerTypeFormView';
import customerTypeService from './customerType.svc';
import customerTypeDomain from './customerType.domain';

import 'angular-ui-sortable';

let customerType = angular.module('customerType', [
    'ui.router',
    'ui.bootstrap',
    customerTypeQuery.name,
    customerTypeList.name,
    customerTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customertype', {
                abstract: true,
                url: '/customertype',
                template: '<customertype></customertype>'
            });
    })
.directive('customertype', customerTypeComponent)
.factory('customerTypeDomain', customerTypeDomain.factory)
.factory('customerTypeService', customerTypeService.factory)
export default customerType;