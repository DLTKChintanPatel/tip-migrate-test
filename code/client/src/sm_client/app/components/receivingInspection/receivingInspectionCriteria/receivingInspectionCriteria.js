// LINT_TAG 73BA95F2CA9C972095679383F025AD0063BF74496DEE43FC695B8033484286D6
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import critRecMeasurementsPopUp  from '../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp';
import critAssetUsageEntry  from '../../common/critAssetUsageEntry/critAssetUsageEntry';

let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    commonCriteriaFindForm.name,
    memoTextFindForm.name,
    infoDrilldownForm.name,
    skillValidation.name,
    skillLevelOverride.name,
    messageDialogBox.name,
    critRecMeasurementsPopUp.name,
    critAssetUsageEntry.name,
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
