// LINT_TAG 5230115D849A55FBBDD11C3783A156ACE0C937735FFD33CB2290FAC62F0EE3DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtProcessCaliResultsComponent from './gtProcessCaliResults.component';
import gtProcessCaliResultsService from './gtProcessCaliResults.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import StandardTextFindFormModule from '../../../common/standardTextFindForm/standardTextFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';

let GtProcessCaliResults = angular.module('gtProcessCaliResults', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', StandardTextFindFormModule.name, 'assetnumberfindform', 'locationfindform',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name,
    SupplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesscaliresults', {
                "url":      '/gtprocesscaliresults',
                "template": '<gtprocesscaliresults></gtprocesscaliresults>',
                "params":   {
                    "ncStatus": null,
                    "ncNumber": null,
                    "ncsn":     null
                },
            });
    })
    .directive('gtprocesscaliresults', gtProcessCaliResultsComponent)
    .factory('gtProcessCaliResultsService', gtProcessCaliResultsService.factory);

export default GtProcessCaliResults;