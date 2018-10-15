// LINT_TAG 16F13C84692BE802368C63FD618A50D5F61BE18CA49935A5F429B790087E6F1D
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