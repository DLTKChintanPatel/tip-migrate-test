// LINT_TAG D5155D8F179057B910D36B4C54B7AF7C215EBA4882E6560FA4BC3839F45BF0B4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmBusinessUnitComponent from './tmBusinessUnit.component';
import tmBusinessUnitService from './tmBusinessUnit.svc';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';


let tmBusinessUnit = angular.module('tmBusinessUnit', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindForm.name, supplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.tmbusinessunit', {
                "url":      '/tmbusinessunit',
                "template": '<tmbusinessunit></tmbusinessunit>'
            });
    })
    .directive('tmbusinessunit', tmBusinessUnitComponent)
    .factory('tmBusinessUnitService', tmBusinessUnitService.factory);

export default tmBusinessUnit;
