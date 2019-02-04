// LINT_TAG A7AD14477BC950EAE1B1A0D1B476F95B8B5A48638040AA2B1B5D886A1A969686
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
let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    commonCriteriaFindForm.name,
    memoTextFindForm.name,
    infoDrilldownForm.name,
    skillValidation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectioncriteria', {
                url: '/receivinginspectioncriteria',
                template: '<receivinginspectioncriteria></receivinginspectioncriteria>'
            });
    })
.directive('receivinginspectioncriteria', receivingInspectionCriteriaComponent)
.factory('receivingInspectionCriteriaService', receivingInspectionCriteriaService.factory);

export default receivingInspectionCriteria;