// LINT_TAG 585E471D70D234B868E780D5DAD61FD0D10E803BAFEE9F69CC5804141F9A049C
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

let gtProcessToolCriteria = angular.module('gtprocesstoolcriteria', [
	'ui.router','dx','ngSanitize','app.common', 'grid', MemoTextFindForm.name,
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