// LINT_TAG 3CB5F26466AB17526E29B000D75CF339740B62764A2D083FBF12638B50C1CEB4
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