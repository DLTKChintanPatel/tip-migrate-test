// LINT_TAG 11617D58360C41E3CA0CA64D3D6B39908F5D24D3B2F9B6A016ADDD6A308D6CDA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import chEscalationComponent from './chEscalation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chEscalationQuery from './chEscalationQuery/chEscalationQuery';
import chEscalationList from './chEscalationList/chEscalationList';
import chEscalationFormView from './chEscalationFormView/chEscalationFormView';
import chEscalationService from './chEscalation.svc';
import chEscalationDomain from './chEscalation.domain';

import 'angular-ui-sortable';

let chEscalation = angular.module('chEscalation', [
    'ui.router',
    'ui.bootstrap',
    chEscalationQuery.name,
    chEscalationList.name,
    chEscalationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chescalation', {
                abstract: true,
                url: '/chescalation',
                template: '<chescalation></chescalation>'
            });
    })
.directive('chescalation', chEscalationComponent)
.factory('chEscalationDomain', chEscalationDomain.factory)
.factory('chEscalationService', chEscalationService.factory)
export default chEscalation;