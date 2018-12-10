// LINT_TAG 658CD616F1F23F1541DE27097C6622CE3B7E08E7613400A3719702B3A000121B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionCriteriaComponent from './receivingInspectionCriteria.component';
import receivingInspectionCriteriaService from './receivingInspectionCriteria.svc';
import commonCriteriaFindForm from "../../common/commonCriteriaFindForm/commonCriteriaFindForm";
import memoTextFindForm from "../../common/memoTextFindForm/memoTextFindForm";
import infoDrilldownForm from "../../common/infoDrilldownForm/infoDrilldownForm";
let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    commonCriteriaFindForm.name,
    memoTextFindForm.name,
    infoDrilldownForm.name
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