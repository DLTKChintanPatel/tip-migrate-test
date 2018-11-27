// LINT_TAG 49B775C9FBAF5C660C3F3ED2DEE542E67F06576D56C1705EF4BB55631354EF75
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import taskCodeComponent from './taskCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import taskCodeQuery from './taskCodeQuery/taskCodeQuery';
import taskCodeList from './taskCodeList/taskCodeList';
import taskCodeFormView from './taskCodeFormView/taskCodeFormView';
import taskCodeService from './taskCode.svc';
import taskCodeDomain from './taskCode.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let taskCode = angular.module('taskCode', [
    'ui.router',
    'ui.bootstrap',
    taskCodeQuery.name,
    taskCodeList.name,
    taskCodeFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode', {
                abstract: true,
                url: '/taskCode',
                template: '<taskcode></taskcode>'
            });
    })
.directive('taskCode', taskCodeComponent)
.factory('taskCodeDomain', taskCodeDomain.factory)
.factory('taskCodeService', taskCodeService.factory)
export default taskCode;