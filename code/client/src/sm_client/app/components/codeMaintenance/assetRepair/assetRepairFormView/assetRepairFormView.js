// LINT_TAG 54AB2E6E59B59DC947C83C1253AD5FB7F6DD1EE22C54AA3BB8A5746901EA720
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairFormViewComponent from './assetRepairFormView.component';
import assetRepairFormViewService from './assetRepairFormView.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import caCategoryFindFormModule from '../../../common/caCategoryFindForm/caCategoryFindForm';
import poNumberFindFormModule from '../../../common/poNumberFindForm/poNumberFindForm';
import assetNumberFindFormModule from '../../../common/assetNumberFindForm/assetNumberFindForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let assetRepairFormView = angular.module('assetRepairFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindFormModule.name, workOrderFindFormModule.name, caCategoryFindFormModule.name, poNumberFindFormModule.name, assetNumberFindFormModule.name,
    LinkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairformview', {
                "url":      '/assetrepairformview',
                "template": '<assetrepairformview></assetrepairformview>',
                "params":   {
                    "ncsn": null                },
            });
    })
    .directive('assetrepairformview', assetRepairFormViewComponent)
    .factory('assetRepairFormViewService', assetRepairFormViewService.factory);

export default assetRepairFormView;
