// LINT_TAG 899A6D0A39F914663B22A52C24068EB09A818B8941C16F47B8AF61960899526E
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
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'manufacturerfindform', 'partnumberfindform', locationCodeFindForm.name, skillLevelFindForm.name, DepartmentFindForm.name, zoomMemoForm.name,
    poNumberFindForm.name, 'infodrilldownform'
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
