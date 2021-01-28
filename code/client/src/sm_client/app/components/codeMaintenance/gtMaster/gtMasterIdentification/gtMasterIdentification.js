// LINT_TAG C474CE3F26CE5089AA48ED7D16EB9A3AD91502C7EA1B2407C2F5BECB7A340011
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import poNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import DepartmentFindForm from '../../../common/contractFindForm/contractFindForm';
import zoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'manufacturerfindform', 'partnumberfindform', locationCodeFindForm.name, skillLevelFindForm.name, DepartmentFindForm.name, zoomMemoForm.name,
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
