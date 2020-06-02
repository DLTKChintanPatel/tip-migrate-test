// LINT_TAG 115CECF0F20784AA256CEEA85CC84775BFD5C9E36B5D74B26CE026E41D61A63
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import taskCodeComponent from './taskCode.component';
import 'angular-sanitize';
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
                "abstract": false,
                "url":      '/taskcode',
                "params":   {
                    "accessType": null,
                },
                "template": '<taskcode></taskcode>'
            });
    })
    .directive('taskcode', taskCodeComponent)
    .factory('taskcodedomain', taskCodeDomain.factory)
    .factory('taskcodeservice', taskCodeService.factory);
export default taskCode;