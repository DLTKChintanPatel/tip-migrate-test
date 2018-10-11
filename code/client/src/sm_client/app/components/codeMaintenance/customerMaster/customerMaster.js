// LINT_TAG 517C90CBC3A212023EDDD472D0D77E20CC55AAACBCE64DFBD8381CC766F11DA2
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
import customerMasterDomain from './customerMaster.domain';

import 'angular-ui-sortable';

let customerMaster = angular.module('customermaster', [
    'ui.router',
    'ui.bootstrap',
    customerMasterQuery.name,
    customerMasterList.name,
    customerMasterGeneral.name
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