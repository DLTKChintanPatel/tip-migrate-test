// LINT_TAG 19B3921C885BE3F7D9EBFCFDB63A17B9CE21CD9A6F40471FDAEE628DCB6C4427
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