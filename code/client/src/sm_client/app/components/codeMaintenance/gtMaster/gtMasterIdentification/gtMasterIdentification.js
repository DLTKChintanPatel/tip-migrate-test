// LINT_TAG B7699BB41D4DEC14CEC287C51ABB6D0B5B8D001AFB1FFE72236794ACF2FB60C3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import poNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import zoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'manufacturerfindform', 'partnumberfindform', locationCodeFindForm.name, skillLevelFindForm.name, zoomMemoForm.name,
    poNumberFindForm.name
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
