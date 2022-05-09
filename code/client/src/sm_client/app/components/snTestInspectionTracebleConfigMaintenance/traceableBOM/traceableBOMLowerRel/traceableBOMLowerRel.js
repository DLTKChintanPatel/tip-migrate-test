// LINT_TAG 89162A4FF51E1AF3C19CD675E067B2FB5B315C09C18DDA0AB48552319934EFE2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableBOMLowerRelComponent from './traceableBOMLowerRel.component';
import traceableBOMLowerRelService from './traceableBOMLowerRel.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let traceableBOMLowerRelModule = angular.module('app.traceablebom.traceablebomlowerrel', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom.traceablebomlowerrel', {
                url: '/traceablebomlowerrel',
                template: '<traceablebomlowerrel></traceablebomlowerrel>'
            });
    })
    .directive('traceablebomlowerrel', traceableBOMLowerRelComponent)
    .factory('traceableBOMLowerRelService', traceableBOMLowerRelService.factory);

export default traceableBOMLowerRelModule;
