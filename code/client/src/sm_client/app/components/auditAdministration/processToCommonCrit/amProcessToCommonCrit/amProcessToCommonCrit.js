// LINT_TAG E953AD3FC7754D137B00F90E76DF9DC9BC82F7614AE6412DE47AB7D54E0D607E

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amProcessToCommonCritComponent from './amProcessToCommonCrit.component';
import amProcessToCommonCritService from './amProcessToCommonCrit.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocesstocommoncrit = angular.module('amprocesstocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocesstocommoncrit', {
                url: '/amprocesstocommoncrit',
                template: '<amprocesstocommoncrit></amprocesstocommoncrit>'
            });
    })
.directive('amprocesstocommoncrit', amProcessToCommonCritComponent)
.factory('amProcessToCommonCritService', amProcessToCommonCritService.factory);

export default amprocesstocommoncrit;