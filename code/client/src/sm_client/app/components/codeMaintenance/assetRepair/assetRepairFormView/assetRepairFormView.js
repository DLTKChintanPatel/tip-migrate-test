// LINT_TAG 801F12148D18050190749D3C75EF4AC8CD37AD35FC939F71A037737E7C7F865E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairFormViewComponent from './assetRepairFormView.component';
import assetRepairFormViewService from './assetRepairFormView.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import categoryCodeFindFormModule from '../../../common/categoryCodeFindForm/categoryCodeFindForm';
import poNumberFindFormModule from '../../../common/poNumberFindForm/poNumberFindForm';
import assetNumberFindFormModule from '../../../common/assetNumberFindForm/assetNumberFindForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let assetRepairFormView = angular.module('assetRepairFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindFormModule.name, workOrderFindFormModule.name, categoryCodeFindFormModule.name, poNumberFindFormModule.name, assetNumberFindFormModule.name,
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
