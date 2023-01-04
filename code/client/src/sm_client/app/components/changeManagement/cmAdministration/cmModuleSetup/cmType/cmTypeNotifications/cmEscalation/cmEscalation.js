// LINT_TAG 93B311F9C1CE5647AEF619D02A8BF1DE108EF23363D65558C53CCE463AA30D8A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmEscalationComponent from './cmEscalation.component';
import cmEscalationService from './cmEscalation.svc';

let cmEscalation = angular.module('cmEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtypenotifications.cmtypeescalation', {
                "url":      '/cmtypeescalation',
                "template": '<cmtypeescalation></cmtypeescalation>'
            });
    })
    .directive('cmtypeescalation', cmEscalationComponent)
    .factory('cmEscalationService', cmEscalationService.factory);

export default cmEscalation;