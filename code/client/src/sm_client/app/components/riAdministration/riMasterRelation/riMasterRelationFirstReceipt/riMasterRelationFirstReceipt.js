// LINT_TAG 1062F39359A1E5A2705D7BBDD79C0EFEF55501E51A06750F11C697B300BC6EF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riMasterRelationFirstReceiptComponent from './riMasterRelationFirstReceipt.component';
import riMasterRelationFirstReceiptService from './riMasterRelationFirstReceipt.svc';

let riMasterRelationFirstReceipt = angular.module('riMasterRelationFirstReceipt', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationfirstreceipt', {
                url: '/rimasterrelationfirstreceipt',
                template: '<rimasterrelationfirstreceipt></rimasterrelationfirstreceipt>',
            });
    })
.directive('rimasterrelationfirstreceipt', riMasterRelationFirstReceiptComponent)
.factory('riMasterRelationFirstReceiptService', riMasterRelationFirstReceiptService.factory);

export default riMasterRelationFirstReceipt;