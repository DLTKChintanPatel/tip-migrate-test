// LINT_TAG FAAF99F6AD3F2B566AF3E6973983B5B6053DE4278FBF23C82124C78D635AB395
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import gtProcessToolCriteriaComponent from './gtProcessToolCriteria.component';
import gtProcessToolCriteriaService from './gtProcessToolCriteria.svc';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelOverride from "../../common/skillLevelOverride/skillLevelOverride";

let gtProcessToolCriteria = angular.module('gtprocesstoolcriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', MemoTextFindForm.name, CommonCriteriaFindForm.name, assetNumberFindForm.name, skillLevelOverride.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesstoolcriteria', {
                "url":      '/gtprocesstoolcriteria',
                "template": '<gtprocesstoolcriteria></gtprocesstoolcriteria>'
            });
    })
    .directive('gtprocesstoolcriteria', gtProcessToolCriteriaComponent)
    .factory('gtProcessToolCriteriaService', gtProcessToolCriteriaService.factory);

export default gtProcessToolCriteria;