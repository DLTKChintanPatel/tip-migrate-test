// LINT_TAG 16D7084EA2BF507C6981A89FFE3100BC52AAA61BDD64A3465C5BCD1266A45045
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkOrderPriorityComponent from './sfeWorkOrderPriority.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
