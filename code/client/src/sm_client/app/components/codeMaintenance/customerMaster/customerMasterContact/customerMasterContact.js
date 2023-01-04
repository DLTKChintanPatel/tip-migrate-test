// LINT_TAG 9F5B1E2CFA42242DD2F5E915185E8370D8F9A2F391EC05318BC1569ADD8BC73E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import customerMasterContactComponent from './customerMasterContact.component';
import customerMasterContactService from './customerMasterContact.svc';

let customerMasterContact = angular.module('customerMasterContact', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermastercontact', {
                url: '/customermastercontact',
                template: '<customermastercontact></customermastercontact>'
            });
    })
.directive('customermastercontact', customerMasterContactComponent)
.factory('customerMasterContactService', customerMasterContactService.factory);

export default customerMasterContact;