// LINT_TAG 89C93C4B6974A96D4C984368A9682FD90D5495266860AE4E74783CD3F8F9E2A9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import surveyApprovalComponent from './surveyApproval.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import surveyApprovalService from './surveyApproval.svc';
import surveyApprovalQuery from './surveyApprovalQuery/surveyApprovalQuery';
import surveyApprovalList from './surveyApprovalList/surveyApprovalList';
import surveyApprovalFormView from './surveyApprovalFormView/surveyApprovalFormView';
import surveyApprovalDomain from './surveyApproval.domain';

import 'angular-ui-sortable';

let surveyApproval = angular.module('surveyapproval', [
    'ui.router',
    'ui.bootstrap',
    surveyApprovalQuery.name,
    surveyApprovalList.name,
    surveyApprovalFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.surveyapproval', {
                "abstract": false,
                "url":      '/surveyapproval',
                "params":   {
                    "accessType": null,
                },
                "template": '<surveyapproval></surveyapproval>'
            });
    })
    .directive('surveyapproval', surveyApprovalComponent)
    .factory('surveyapprovaldomain', surveyApprovalDomain.factory)
    .factory('surveyapprovalservice', surveyApprovalService.factory);
export default surveyApproval;