// LINT_TAG 61226C64F2B749566BD87EB9C814B7AD25EF50B141985B32B87FD33BF3C59522
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'manufacturerfindform', 'partnumberfindform', locationCodeFindForm.name, skillLevelFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gtmaster.gtmasteridentification', {
                "url":      '/gtmasteridentification',
                "template": '<gtmasteridentification></gtmasteridentification>',
                "params":   {
                    "creationInitiated": false
                }
            });
    })
    .directive('gtmasteridentification', gtMasterIdentificationComponent)
    .factory('gtMasterIdentificationService', gtMasterIdentificationService.factory);
export default gtMasterIdentification;
