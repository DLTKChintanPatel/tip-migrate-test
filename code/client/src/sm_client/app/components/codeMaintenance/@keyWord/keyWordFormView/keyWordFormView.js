// LINT_TAG 9842DC9336768695AD2D703C5C2FD35FBBAFA40D899E1C930A15AB3E037DD576
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import keyWordFormViewComponent from './keyWordFormView.component';
import keyWordFormViewService from './keyWordFormView.svc';

let keyWordFormView = angular.module('keyWordFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordformview', {
                url: '/keywordformview',
                params: {
                    redirectToState: null
                },
                template: '<keywordformview></keywordformview>'
            });
    })
.directive('keywordformview', keyWordFormViewComponent)
.factory('keyWordFormViewService', keyWordFormViewService.factory);

export default keyWordFormView;