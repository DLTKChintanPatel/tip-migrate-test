// LINT_TAG BC5C46484AB6DF3A705EEFABFFDCC46A3ADE3C6AE9982E33AB503DD786E28008
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmEscalationComponent from './tmEscalation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmEscalationQuery from './tmEscalationQuery/tmEscalationQuery';
import tmEscalationList from './tmEscalationList/tmEscalationList';
import tmEscalationFormView from './tmEscalationFormView/tmEscalationFormView';
import tmEscalationService from './tmEscalation.svc';
import tmEscalationDomain from './tmEscalation.domain';

import 'angular-ui-sortable';

let tmEscalation = angular.module('tmEscalation', [
    'ui.router',
    'ui.bootstrap',
    tmEscalationQuery.name,
    tmEscalationList.name,
    tmEscalationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmescalation', {
                abstract: true,
                url: '/tmescalation',
                template: '<tmescalation></tmescalation>'
            });
    })
.directive('tmescalation', tmEscalationComponent)
.factory('tmEscalationDomain', tmEscalationDomain.factory)
.factory('tmEscalationService', tmEscalationService.factory)
export default tmEscalation;