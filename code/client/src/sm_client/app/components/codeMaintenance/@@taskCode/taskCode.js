// LINT_TAG 97B2720BB5075B2BB833C997F06EC01F6C2289327EE9674BC9936297B60AB966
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