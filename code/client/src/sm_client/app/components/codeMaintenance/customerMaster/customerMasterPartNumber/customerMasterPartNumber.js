// LINT_TAG 45F8F42951CB90583CEB2D74E062CE82058B2C555A436603E3B8AC06D7FDC030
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
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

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