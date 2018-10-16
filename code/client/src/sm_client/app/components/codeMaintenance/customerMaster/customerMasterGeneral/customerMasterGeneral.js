// LINT_TAG 71C77ECDA3E388F00771E8640FD6BD81ECD50761884D3E6954B80E59A017CFFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterGeneralComponent from './customerMasterGeneral.component';
import customerMasterGeneralService from './customerMasterGeneral.svc';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';

let customerMasterGeneral = angular.module('customerMasterGeneral', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermastergeneral', {
                url: '/customermastergeneral',
                template: '<customermastergeneral></customermastergeneral>'
            });
    })
.directive('customermastergeneral', customerMasterGeneralComponent)
.factory('customerMasterGeneralService', customerMasterGeneralService.factory);

export default customerMasterGeneral;