// LINT_TAG 48BC89E7AD632AC4BA1CC418E4AD7BEEFD1C88AAD174CBB2245A391BCC60E6F4
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkOrderPriorityComponent from './sfeWorkOrderPriority.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sfeWorkOrderPriorityQuery from './sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery';
import sfeWorkOrderPriorityList from './sfeWorkOrderPriorityList/sfeWorkOrderPriorityList';
import sfeWorkOrderPriorityFormView from './sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView';
import sfeWorkOrderPriorityService from './sfeWorkOrderPriority.svc';
import sfeWorkOrderPriorityDomain from './sfeWorkOrderPriority.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let sfeWorkOrderPriority = angular.module('sfeWorkOrderPriority', [
    'ui.router',
    'ui.bootstrap',
    sfeWorkOrderPriorityQuery.name,
    sfeWorkOrderPriorityList.name,
    sfeWorkOrderPriorityFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sfeworkorderpriority', {
                "abstract": true,
                "url":      '/sfeworkorderpriority',
                "template": '<sfeworkorderpriority></sfeworkorderpriority>'
            });
    })
    .directive('sfeworkorderpriority', sfeWorkOrderPriorityComponent)
    .factory('sfeWorkOrderPriorityDomain', sfeWorkOrderPriorityDomain.factory)
    .factory('sfeWorkOrderPriorityService', sfeWorkOrderPriorityService.factory);

export default sfeWorkOrderPriority;
