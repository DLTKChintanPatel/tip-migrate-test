// LINT_TAG E4FDCA5ECB75C38E25963DEC936BC0FF7F4242892305085B78A3A8491008BF52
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
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    commonCriteriaFindForm.name,
    memoTextFindForm.name,
    infoDrilldownForm.name,
    skillValidation.name,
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