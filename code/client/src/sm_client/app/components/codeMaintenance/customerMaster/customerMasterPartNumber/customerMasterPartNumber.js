// LINT_TAG 5B007CB0F4A7318B414FE0EC50375F35700C8B1D89C0BD0E8DBB786A23EE3B6E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterPartNumberComponent from './customerMasterPartNumber.component';
import customerMasterPartNumberService from './customerMasterPartNumber.svc';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let customerMasterPartNumber = angular.module('customerMasterPartNumber', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterpartnumber', {
                url: '/customermasterpartnumber',
                template: '<customermasterpartnumber></customermasterpartnumber>'
            });
    })
.directive('customermasterpartnumber', customerMasterPartNumberComponent)
.factory('customerMasterPartNumberService', customerMasterPartNumberService.factory);

export default customerMasterPartNumber;