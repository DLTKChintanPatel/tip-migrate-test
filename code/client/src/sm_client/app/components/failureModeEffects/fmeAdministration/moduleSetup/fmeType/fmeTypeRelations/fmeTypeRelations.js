// LINT_TAG B36120FE47313C501C287389CD34E53C9840C39F291756A81C554F5CBFB936AA
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeRelationsComponent from './fmeTypeRelations.component';
import fmeTypeRelationsService from './fmeTypeRelations.svc';

let fmeTypeRelations = angular.module('fmeTypeRelations', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetyperelations', {
                "abstract": true,
                "url":      '/fmetyperelations',
                "template": '<fmetyperelations></fmetyperelations>'
            });
    })
    .directive('fmetyperelations', fmeTypeRelationsComponent)
    .factory('fmeTypeRelationsService', fmeTypeRelationsService.factory);

export default fmeTypeRelations;