// LINT_TAG 277F8ACDD538EAD864A78E1218BE243AF8280CBB9283512789F584CFB56B5F06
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

let gtProcessToolCriteria = angular.module('gtprocesstoolcriteria', [
	'ui.router','dx','ngSanitize','app.common', 'grid', MemoTextFindForm.name, CommonCriteriaFindForm.name,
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