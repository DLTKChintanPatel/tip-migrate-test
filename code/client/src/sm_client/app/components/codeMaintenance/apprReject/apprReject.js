// LINT_TAG 369C6AFE94BA5D60F44E80AC588B39A2629ED7B482D4761D2C3C53271A2F6947
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import apprRejectComponent from './apprReject.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apprRejectService from './apprReject.svc';
import apprRejectQuery from './apprRejectQuery/apprRejectQuery';
import apprRejectList from './apprRejectList/apprRejectList';
import apprRejectFormView from './apprRejectFormView/apprRejectFormView';
import apprRejectDomain from './apprReject.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let apprReject = angular.module('apprreject', [
    'ui.router',
    'ui.bootstrap',
    apprRejectQuery.name,
    apprRejectList.name,
    apprRejectFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.apprreject', {
                "abstract": false,
                "url":      '/apprreject',
                "params":   {
                    "accessType": null,
                },
                "template": '<apprreject></apprreject>'
            });
    })
    .directive('apprreject', apprRejectComponent)
    .factory('apprrejectdomain', apprRejectDomain.factory)
    .factory('apprrejectservice', apprRejectService.factory);
export default apprReject;