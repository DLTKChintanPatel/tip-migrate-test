// LINT_TAG C2F027FE4C432E947FA7A885A06328C14B7317E7210E2106CF2E73206ECCF972
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmBusinessUnitComponent from './tmBusinessUnit.component';
import tmBusinessUnitService from './tmBusinessUnit.svc';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import jobCodeFindForm from '../../../../common/jobCodeFindForm/jobCodeFindForm';
import personnelIdFindFormModule  from '../../../../common/personnelIdFindForm/personnelIdFindForm';

let tmBusinessUnit = angular.module('tmBusinessUnit', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindForm.name, supplierFindForm.name, jobCodeFindForm.name, personnelIdFindFormModule.name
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
