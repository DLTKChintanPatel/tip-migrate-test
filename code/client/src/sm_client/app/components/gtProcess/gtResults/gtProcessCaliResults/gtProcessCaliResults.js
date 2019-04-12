// LINT_TAG B53CC4EAE640E9E9C81574375CDA4C1E42969A9722768F1DF291D3E67D19284F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtProcessCaliResultsComponent from './gtProcessCaliResults.component';
import gtProcessCaliResultsService from './gtProcessCaliResults.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import LinkedNcCreationPrompt from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';
import standardTextFindForm from '../../../common/standardTextFindForm/standardTextFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';

let GtProcessCaliResults = angular.module('gtProcessCaliResults', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'standardtextfindform','assetnumberfindform','locationfindform',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesscaliresults', {
                url: '/gtprocesscaliresults',
                template: '<gtprocesscaliresults></gtprocesscaliresults>'
            });
    })
.directive('gtprocesscaliresults', gtProcessCaliResultsComponent)
.factory('gtProcessCaliResultsService', gtProcessCaliResultsService.factory);

export default GtProcessCaliResults;