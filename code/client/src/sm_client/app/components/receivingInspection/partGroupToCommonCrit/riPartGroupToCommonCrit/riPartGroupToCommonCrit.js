// LINT_TAG D9936431894C00C81EAFF194C0AF15A3DD826A18E4B20BBAFB44F4888F919528

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPartGroupToCommonCritComponent from './riPartGroupToCommonCrit.component';
import riPartGroupToCommonCritService from './riPartGroupToCommonCrit.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let ripartgrouptocommoncrit = angular.module('ripartgrouptocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ripartgrouptocommonrelation.ripartgrouptocommoncrit', {
                url: '/ripartgrouptocommoncrit',
                template: '<ripartgrouptocommoncrit></ripartgrouptocommoncrit>'
            });
    })
.directive('ripartgrouptocommoncrit', riPartGroupToCommonCritComponent)
.factory('riPartGroupToCommonCritService', riPartGroupToCommonCritService.factory);

export default ripartgrouptocommoncrit;