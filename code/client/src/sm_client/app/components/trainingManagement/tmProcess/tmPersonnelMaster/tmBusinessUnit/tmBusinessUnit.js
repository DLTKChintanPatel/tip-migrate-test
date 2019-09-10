// LINT_TAG E0D0DBA818C0D9400451154B8E5EBA3F8969F3AFF0491300DB37B82509F5CC6D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmBusinessUnitComponent from './tmBusinessUnit.component';
import tmBusinessUnitService from './tmBusinessUnit.svc';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import jobCodeFindForm from '../../../../common/jobCodeFindForm/jobCodeFindForm';

let tmBusinessUnit = angular.module('tmBusinessUnit', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindForm.name, supplierFindForm.name, jobCodeFindForm.name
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
