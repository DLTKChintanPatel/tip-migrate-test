// LINT_TAG 92186EE2B6C2404E4C7EE9153FF54141C48AD9F5B536AB6776E4039ED6EB6022
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderFormViewComponent from './repairOrderFormView.component';
import repairOrderFormViewService from './repairOrderFormView.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';

let repairOrderFormView = angular.module('repairOrderFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', partNumberFindForm.name, customerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderformview', {
                "url":      '/repairorderformview',
                "template": '<repairorderformview></repairorderformview>'
            });
    })
    .directive('repairorderformview', repairOrderFormViewComponent)
    .factory('repairOrderFormViewService', repairOrderFormViewService.factory);

export default repairOrderFormView;