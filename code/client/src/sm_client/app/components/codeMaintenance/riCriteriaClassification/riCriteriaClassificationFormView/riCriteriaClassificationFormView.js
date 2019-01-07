// LINT_TAG E2924CABDB3048643FD59A0C781ADAD5B877E100C3DC29B5B74B5D0178A25BCE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaClassificationFormViewComponent from './riCriteriaClassificationFormView.component';
import riCriteriaClassificationFormViewService from './riCriteriaClassificationFormView.svc';

let riCriteriaClassificationFormView = angular.module('riCriteriaClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationformview', {
                url: '/ricriteriaclassificationformview',
                template: '<ricriteriaclassificationformview></ricriteriaclassificationformview>'
            });
    })
.directive('ricriteriaclassificationformview', riCriteriaClassificationFormViewComponent)
.factory('riCriteriaClassificationFormViewService', riCriteriaClassificationFormViewService.factory);

export default riCriteriaClassificationFormView;