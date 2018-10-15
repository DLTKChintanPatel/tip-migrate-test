// LINT_TAG B2CCB178E21F5555F73CBA35115B12398AC478E2BA2DA3B71E454A78A5CD6F02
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