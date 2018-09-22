'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import taskCodeComponent from './taskCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import taskCodeService from './taskCode.svc';
import taskCodeQuery from './taskCodeQuery/taskCodeQuery';
import taskCodeList from './taskCodeList/taskCodeList';
import taskCodeFormView from './taskCodeFormView/taskCodeFormView';
import taskCodeDomain from './taskCode.domain';

import 'angular-ui-sortable';

let taskCode = angular.module('taskcode', [
    'ui.router',
    'ui.bootstrap',
    taskCodeQuery.name,
    taskCodeList.name,
    taskCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode', {
                abstract: false,
                url: '/taskcode',
                params: {
                    accessType: null,
                },
                template: '<taskcode></taskcode>'
            });
    })
.directive('taskcode', taskCodeComponent)
.factory('taskcodedomain', taskCodeDomain.factory)
.factory('taskcodeservice', taskCodeService.factory)
export default taskCode;