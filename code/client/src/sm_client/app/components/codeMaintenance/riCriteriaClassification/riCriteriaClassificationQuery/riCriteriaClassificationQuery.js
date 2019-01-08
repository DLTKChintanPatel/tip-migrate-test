// LINT_TAG 4EFA56AEB715D0C5621DA419B819D6231A822B372FF3FFFAFA54D07759CB4538
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaClassificationQueryComponent from './riCriteriaClassificationQuery.component';
import riCriteriaClassificationQueryService from './riCriteriaClassificationQuery.svc';

let riCriteriaClassificationQuery = angular.module('riCriteriaClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationquery', {
                url: '/ricriteriaclassificationquery',
                template: '<ricriteriaclassificationquery></ricriteriaclassificationquery>'
            });
    })
.directive('ricriteriaclassificationquery', riCriteriaClassificationQueryComponent)
.factory('riCriteriaClassificationQueryService', riCriteriaClassificationQueryService.factory);

export default riCriteriaClassificationQuery;