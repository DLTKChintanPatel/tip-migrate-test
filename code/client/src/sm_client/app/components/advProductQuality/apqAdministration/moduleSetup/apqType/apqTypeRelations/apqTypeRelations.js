// LINT_TAG 2FA464388D8093B5685D05C554E27A4F10936955FEADA899DAAAF4C3E9C66D5E
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqTypeRelationsComponent from './apqTypeRelations.component';
import apqTypeRelationsService from './apqTypeRelations.svc';

let apqTypeRelations = angular.module('apqTypeRelations', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtyperelations', {
                "abstract": true,
                "url":      '/apqtyperelations',
                "template": '<apqtyperelations></apqtyperelations>'
            });
    })
    .directive('apqtyperelations', apqTypeRelationsComponent)
    .factory('apqTypeRelationsService', apqTypeRelationsService.factory);

export default apqTypeRelations;