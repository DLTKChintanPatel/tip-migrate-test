// LINT_TAG 4E1FC496DF7769A5900CEAEB25503EE8A8BBC9BDFB031EC78163FAE80C921C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dispositionCodeComponent from './dispositionCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import dispositionCodeService from './dispositionCode.svc';
import dispositionCodeQuery from './dispositionCodeQuery/dispositionCodeQuery';
import dispositionCodeList from './dispositionCodeList/dispositionCodeList';
import dispositionCodeFormView from './dispositionCodeFormView/dispositionCodeFormView';
import dispositionCodeDomain from './dispositionCode.domain';

import 'angular-ui-sortable';

let dispositionCode = angular.module('dispositioncode', [
    'ui.router',
    'ui.bootstrap',
    dispositionCodeQuery.name,
    dispositionCodeList.name,
    dispositionCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode', {
                abstract: false,
                url: '/dispositioncode',
                params: {
                    accessType: null,
                },
                template: '<dispositioncode></dispositioncode>'
            });
    })
.directive('dispositioncode', dispositionCodeComponent)
.factory('dispositioncodedomain', dispositionCodeDomain.factory)
.factory('dispositioncodeservice', dispositionCodeService.factory)
export default dispositionCode;