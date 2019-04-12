// LINT_TAG 1937A21010F494DE7B77FCAFF9187F054CB183DEC9B4D774A4935F1033C2408C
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