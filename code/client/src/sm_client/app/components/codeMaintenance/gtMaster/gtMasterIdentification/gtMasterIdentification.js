// LINT_TAG 8C0AB1BD5FDC8E665FA8C98E7EED2F02739586AADAD37FAC04BC0957AE2D6A54
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import zoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'manufacturerfindform', 'partnumberfindform', locationCodeFindForm.name, skillLevelFindForm.name, zoomMemoForm.name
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
