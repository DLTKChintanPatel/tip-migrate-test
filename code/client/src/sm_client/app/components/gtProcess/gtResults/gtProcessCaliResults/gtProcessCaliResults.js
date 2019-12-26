// LINT_TAG D4F38FA9E2C3184E3FC4BC8A5F0FF149B4204B231C1856461423928EB1761F22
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
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'standardtextfindform', 'assetnumberfindform', 'locationfindform',
    infoDrilldownForm.name,
    LinkedNcCreationPrompt.name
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