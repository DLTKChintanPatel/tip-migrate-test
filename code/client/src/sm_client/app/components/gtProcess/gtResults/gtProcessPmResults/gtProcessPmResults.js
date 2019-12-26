// LINT_TAG 2B8385DCB895CF8CFFEB341927BBA5DD0D3D1269D0C5818AC3098B6E39FC88F7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtProcessPmResultsComponent from './gtProcessPmResults.component';
import gtProcessPmResultsService from './gtProcessPmResults.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import standardTextFindForm from '../../../common/standardTextFindForm/standardTextFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';
import maintenanceDetailsModule from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails';

let GtProcessPmResults = angular.module('gtProcessPmResults', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'standardtextfindform', 'assetnumberfindform', 'locationfindform', maintenanceDetailsModule.name,
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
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