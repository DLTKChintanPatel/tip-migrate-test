// LINT_TAG 3584B5E9D0944990214344B033809DBC254C7F067E72B6CEFCB2B4E808A2D015
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import customerMasterComponent from './customerMaster.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import customerMasterService from './customerMaster.svc';
import customerMasterQuery from './customerMasterQuery/customerMasterQuery';
import customerMasterList from './customerMasterList/customerMasterList';
import customerMasterGeneral from './customerMasterGeneral/customerMasterGeneral';
import customerMasterAddress from './customerMasterAddress/customerMasterAddress';
import customerMasterContact from './customerMasterContact/customerMasterContact';
import customerMasterPartNumber from './customerMasterPartNumber/customerMasterPartNumber';
import customerMasterDomain from './customerMaster.domain';

import 'angular-ui-sortable';

let customerMaster = angular.module('customermaster', [
    'ui.router',
    'ui.bootstrap',
    customerMasterQuery.name,
    customerMasterList.name,
    customerMasterGeneral.name,
    customerMasterAddress.name,
    customerMasterContact.name,
    customerMasterPartNumber.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster', {
                abstract: false,
                url: '/customermaster',
                params: {
                    accessType: null,
                },
                template: '<customermaster></customermaster>'
            });
    })
.directive('customermaster', customerMasterComponent)
.factory('customermasterdomain', customerMasterDomain.factory)
.factory('customermasterservice', customerMasterService.factory)
export default customerMaster;