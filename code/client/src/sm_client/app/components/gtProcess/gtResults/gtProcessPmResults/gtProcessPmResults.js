// LINT_TAG BA692AE3925FCF4F2312A43A0C303B63375F153F5738B3AF3B9D3E2A498805F2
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
	'ui.router','dx','ngSanitize','app.common', 'grid', 'standardtextfindform','assetnumberfindform','locationfindform',maintenanceDetailsModule.name,
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesspmresults', {
                url: '/gtprocesspmresults',
                template: '<gtprocesspmresults></gtprocesspmresults>'
            });
    })
.directive('gtprocesspmresults', gtProcessPmResultsComponent)
.factory('gtProcessPmResultsService', gtProcessPmResultsService.factory);

export default GtProcessPmResults;