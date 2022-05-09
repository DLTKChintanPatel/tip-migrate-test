// LINT_TAG 8AC9689BCFEF165262B1BE57DE40FCB56E205BEF036FA78286B260DC2113529C

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amAuditTypeToCommonCritComponent from './amAuditTypeToCommonCrit.component';
import amAuditTypeToCommonCritService from './amAuditTypeToCommonCrit.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let amaudittypetocommoncrit = angular.module('amaudittypetocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amaudittypetocommonrelation.amaudittypetocommoncrit', {
                url: '/amaudittypetocommoncrit',
                template: '<amaudittypetocommoncrit></amaudittypetocommoncrit>'
            });
    })
.directive('amaudittypetocommoncrit', amAuditTypeToCommonCritComponent)
.factory('amAuditTypeToCommonCritService', amAuditTypeToCommonCritService.factory);

export default amaudittypetocommoncrit;