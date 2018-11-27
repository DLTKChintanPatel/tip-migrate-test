// LINT_TAG 203B276FB6956ED00B548DE68C62C5568A45B2A40A680A4E710BC40279F772CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import keywordFormViewComponent from './keywordFormView.component';
import keywordFormViewService from './keywordFormView.svc';

let keywordFormView = angular.module('keywordFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordformview', {
                url: '/keywordformview',
                template: '<keywordformview></keywordformview>'
            });
    })
.directive('keywordformview', keywordFormViewComponent)
.factory('keywordFormViewService', keywordFormViewService.factory);

export default keywordFormView;