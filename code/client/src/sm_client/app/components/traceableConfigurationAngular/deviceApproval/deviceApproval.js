'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import deviceApprovalComponent from './deviceApproval.component';
import deviceApprovalService from './deviceApproval.svc';
import itemMasterControlForm from '../../common/itemMasterControlForm/itemMasterControlForm';

import 'angular-ui-sortable';

let deviceApproval = angular.module('deviceapproval', [
    'ui.router','dx','ngSanitize', 'grid',
    itemMasterControlForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.deviceapproval', {
                url: '/deviceapproval',
                template: '<deviceapproval></deviceapproval>'
            });
    })
.directive('deviceapproval', deviceApprovalComponent)
.factory('deviceapprovalservice', deviceApprovalService.factory);
export default deviceApproval;