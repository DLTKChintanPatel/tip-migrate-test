// LINT_TAG 37D346B3ACD43532B07548F45C1FB7E4ADD120FA396442BE320C5B84E994E20C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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