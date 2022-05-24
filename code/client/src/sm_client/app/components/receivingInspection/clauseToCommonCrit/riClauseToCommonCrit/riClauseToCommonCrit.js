// LINT_TAG 962628E7E9BBD05848E49A0FB3822E0BECAC5B31CCF0E8F4FD8A615F1AC630D4

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riClauseToCommonCritComponent from './riClauseToCommonCrit.component';
import riClauseToCommonCritService from './riClauseToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import commonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let riclausetocommoncrit = angular.module('riclausetocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', commonCriteriaFindForm.name, messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclausetocommonrelation.riclausetocommoncrit', {
                url: '/riclausetocommoncrit',
                template: '<riclausetocommoncrit></riclausetocommoncrit>'
            });
    })
.directive('riclausetocommoncrit', riClauseToCommonCritComponent)
.factory('riClauseToCommonCritService', riClauseToCommonCritService.factory);

export default riclausetocommoncrit;