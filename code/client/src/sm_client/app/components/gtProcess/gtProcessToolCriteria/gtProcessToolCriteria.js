// LINT_TAG EE17D93327A70D3009363DD6AD05A02086DA0C7A6B53BFE0E682AB689278B3D4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import gtProcessToolCriteriaComponent from './gtProcessToolCriteria.component';
import gtProcessToolCriteriaService from './gtProcessToolCriteria.svc';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelOverride from "../../common/skillLevelOverride/skillLevelOverride";
import critAssetUsageEntry  from '../../common/critAssetUsageEntry/critAssetUsageEntry';

let gtProcessToolCriteria = angular.module('gtprocesstoolcriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', MemoTextFindForm.name, CommonCriteriaFindForm.name, assetNumberFindForm.name, skillLevelOverride.name,
    critAssetUsageEntry.name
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
