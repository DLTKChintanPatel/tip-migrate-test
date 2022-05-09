// LINT_TAG FD4B9D722AD76CA3084A8AB2AE1662F4AD4558AB8BDFC2B7BAA108535FB4F728
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import customerMasterComponent from './customerMaster.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import customerMasterService from './customerMaster.svc';
import customerMasterQuery from './customerMasterQuery/customerMasterQuery';
import customerMasterList from './customerMasterList/customerMasterList';
import customerMasterGeneral from './customerMasterGeneral/customerMasterGeneral';
import customerMasterAddress from './customerMasterAddress/customerMasterAddress';
import customerMasterContact from './customerMasterContact/customerMasterContact';
import customerMasterPartNumber from './customerMasterPartNumber/customerMasterPartNumber';
import customerMasterDomain from './customerMaster.domain';

import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let customerMaster = angular.module('customermaster', [
    'ui.router',
    'ui.bootstrap',
    customerMasterQuery.name,
    customerMasterList.name,
    customerMasterGeneral.name,
    customerMasterAddress.name,
    customerMasterContact.name,
    customerMasterPartNumber.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster', {
                "abstract": true,
                "url":      '/customermaster',
                "params":   {
                    "accessType": null,
                },
                "template": '<customermaster></customermaster>'
            });
    })
    .directive('customermaster', customerMasterComponent)
    .factory('customermasterdomain', customerMasterDomain.factory)
    .factory('customermasterservice', customerMasterService.factory);
export default customerMaster;