// LINT_TAG F1AE406998C1542F1A68E46F850D64B3DF2077CF45D4A60286BCC098D9F528C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import standardTextComponent from './standardText.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import standardTextQuery from './standardTextQuery/standardTextQuery';
import standardTextList from './standardTextList/standardTextList';
import standardTextFormView from './standardTextFormView/standardTextFormView';
import standardTextService from './standardText.svc';
import standardTextDomain from './standardText.domain';

import 'angular-ui-sortable';

let standardText = angular.module('standardText', [
    'ui.router',
    'ui.bootstrap',
    standardTextQuery.name,
    standardTextList.name,
    standardTextFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardtext', {
                abstract: true,
                url: '/standardtext',
                template: '<standardtext></standardtext>'
            });
    })
.directive('standardtext', standardTextComponent)
.factory('standardTextDomain', standardTextDomain.factory)
.factory('standardTextService', standardTextService.factory)
export default standardText;