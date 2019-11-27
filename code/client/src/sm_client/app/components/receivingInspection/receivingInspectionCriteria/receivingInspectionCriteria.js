// LINT_TAG F5B9810B6011A5301464751F0966A9A1B40AA99A2A47CD4A7E829B21D236C682
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionCriteriaComponent from './receivingInspectionCriteria.component';
import receivingInspectionCriteriaService from './receivingInspectionCriteria.svc';
import commonCriteriaFindForm from "../../common/commonCriteriaFindForm/commonCriteriaFindForm";
import memoTextFindForm from "../../common/memoTextFindForm/memoTextFindForm";
import infoDrilldownForm from "../../common/infoDrilldownForm/infoDrilldownForm";
import skillValidation from "../../common/skillValidation/skillValidation";
import skillLevelOverride from "../../common/skillLevelOverride/skillLevelOverride";
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    commonCriteriaFindForm.name,
    memoTextFindForm.name,
    infoDrilldownForm.name,
    skillValidation.name,
    skillLevelOverride.name,
    assetNumberFindForm.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectioncriteria', {
                "url":      '/receivinginspectioncriteria',
                "template": '<receivinginspectioncriteria></receivinginspectioncriteria>'
            });
    })
    .directive('receivinginspectioncriteria', receivingInspectionCriteriaComponent)
    .factory('receivingInspectionCriteriaService', receivingInspectionCriteriaService.factory);

export default receivingInspectionCriteria;