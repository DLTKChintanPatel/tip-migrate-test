// LINT_TAG 67FAFE7717EFCCA8E8513BA0B43A2A253C199DD9039213A1EF9D89D3DCCBE57D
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
    'ui.router','dx','ngSanitize','app.common', 'grid',
    PartNumberFindForm.name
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