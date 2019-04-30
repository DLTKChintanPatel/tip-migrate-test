// LINT_TAG 4BE0033CB9DF2DB0AEA6F0F99136F3EA3EA25B00781BA42B6B284CA5BDF02160
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gtProcessToolCriteriaComponent from './gtProcessToolCriteria.component';
import gtProcessToolCriteriaService from './gtProcessToolCriteria.svc';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';

let gtProcessToolCriteria = angular.module('gtprocesstoolcriteria', [
	'ui.router','dx','ngSanitize','app.common', 'grid', MemoTextFindForm.name, CommonCriteriaFindForm.name, assetNumberFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesstoolcriteria', {
                url: '/gtprocesstoolcriteria',
                template: '<gtprocesstoolcriteria></gtprocesstoolcriteria>'
            });
    })
.directive('gtprocesstoolcriteria', gtProcessToolCriteriaComponent)
.factory('gtProcessToolCriteriaService', gtProcessToolCriteriaService.factory);

export default gtProcessToolCriteria;