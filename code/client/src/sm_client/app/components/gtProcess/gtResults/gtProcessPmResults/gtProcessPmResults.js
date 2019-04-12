// LINT_TAG B53CC4EAE640E9E9C81574375CDA4C1E42969A9722768F1DF291D3E67D19284F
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