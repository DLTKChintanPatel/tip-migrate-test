// LINT_TAG F49EDD6FFE6B3D0F5A831441013CCB7E7BB56B1F91B8CCFFF742B93FAC2929A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import chVoidComplaintComponent from './chVoidComplaint.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
