// LINT_TAG 26225503ABCBD1DCCABB9AB65F74FE07287577F5E5BD6777445BFB69F12883EA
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