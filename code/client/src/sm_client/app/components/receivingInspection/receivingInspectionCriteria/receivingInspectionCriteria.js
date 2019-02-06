// LINT_TAG A0D188ADB45B165222C681D50C4AD4B14478EB866BEEB35AA09C9BACF277193C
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