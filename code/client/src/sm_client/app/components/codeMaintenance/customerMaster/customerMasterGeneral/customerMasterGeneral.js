// LINT_TAG 197880907E7333187B63546C4BD4B7A411072000AF296C6B597BF00782AB88E5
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
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', customerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermastergeneral', {
                "url":      '/customermastergeneral',
                "template": '<customermastergeneral></customermastergeneral>'
            });
    })
    .directive('customermastergeneral', customerMasterGeneralComponent)
    .factory('customerMasterGeneralService', customerMasterGeneralService.factory);

export default customerMasterGeneral;