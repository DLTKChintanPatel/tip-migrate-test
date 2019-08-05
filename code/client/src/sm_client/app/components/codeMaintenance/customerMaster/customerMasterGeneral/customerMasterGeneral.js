// LINT_TAG E7D4C69D1CB76D78406185E9AFE4989CB52AF0338C6E22F978DAFFBB94F5CE8B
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