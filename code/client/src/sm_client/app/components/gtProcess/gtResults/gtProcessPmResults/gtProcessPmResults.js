// LINT_TAG 2789AE1DFB5A3CE21A555FD78F18859A1947C563BA23754EE66675CAF04F008C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtProcessPmResultsComponent from './gtProcessPmResults.component';
import gtProcessPmResultsService from './gtProcessPmResults.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import StandardTextFindFormModule from '../../../common/standardTextFindForm/standardTextFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import maintenanceDetailsModule from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails';

let GtProcessPmResults = angular.module('gtProcessPmResults', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', StandardTextFindFormModule.name, 'assetnumberfindform', 'locationfindform', maintenanceDetailsModule.name,
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name,
    SupplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesspmresults', {
                "url":      '/gtprocesspmresults',
                "template": '<gtprocesspmresults></gtprocesspmresults>',
                "params":   {
                    "ncStatus": null,
                    "ncNumber": null,
                    "ncsn":     null
                },
            });
    })
    .directive('gtprocesspmresults', gtProcessPmResultsComponent)
    .factory('gtProcessPmResultsService', gtProcessPmResultsService.factory);

export default GtProcessPmResults;