// LINT_TAG 550713500602A894D7D350CDB93068A9864C8A231A68889564C43C3A9ACE8D36
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import chVoidComplaintComponent from './chVoidComplaint.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chVoidComplaintQuery from './chVoidComplaintQuery/chVoidComplaintQuery';
import chVoidComplaintList from './chVoidComplaintList/chVoidComplaintList';
import chVoidComplaintFormView from './chVoidComplaintFormView/chVoidComplaintFormView';
import chVoidComplaintService from './chVoidComplaint.svc';
import chVoidComplaintDomain from './chVoidComplaint.domain';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';
let chVoidComplaint = angular.module('app.chVoidComplaint', [
        'ui.router',
        'ui.bootstrap',
        chVoidComplaintQuery.name,
        chVoidComplaintList.name,
        chVoidComplaintFormView.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chvoidcomplaint', {
                abstract: true,
                url: '/chvoidcomplaint',
                template: '<chvoidcomplaint></chvoidcomplaint>'
            });
    })
    .directive('chvoidcomplaint', chVoidComplaintComponent)
    .factory('chVoidComplaintDomain', chVoidComplaintDomain.factory)
    .factory('chVoidComplaintService', chVoidComplaintService.factory)
export default chVoidComplaint;
