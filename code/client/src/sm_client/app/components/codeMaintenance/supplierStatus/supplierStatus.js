// LINT_TAG CCC2407E0F8870F761AEC93AEA73BB561015AF24B35D6AE2706F2C0595753AD9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import supplierStatusComponent from './supplierStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierStatusService from './supplierStatus.svc';
import supplierStatusQuery from './supplierStatusQuery/supplierStatusQuery';
import supplierStatusList from './supplierStatusList/supplierStatusList';
import supplierStatusFormView from './supplierStatusFormView/supplierStatusFormView';
import supplierStatusDomain from './supplierStatus.domain';

import 'angular-ui-sortable';

let supplierStatus = angular.module('supplierstatus', [
    'ui.router',
    'ui.bootstrap',
    supplierStatusQuery.name,
    supplierStatusList.name,
    supplierStatusFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.supplierstatus', {
                "abstract": false,
                "url":      '/supplierstatus',
                "params":   {
                    "accessType": null,
                },
                "template": '<supplierstatus></supplierstatus>'
            });
    })
    .directive('supplierstatus', supplierStatusComponent)
    .factory('supplierstatusdomain', supplierStatusDomain.factory)
    .factory('supplierstatusservice', supplierStatusService.factory);
export default supplierStatus;