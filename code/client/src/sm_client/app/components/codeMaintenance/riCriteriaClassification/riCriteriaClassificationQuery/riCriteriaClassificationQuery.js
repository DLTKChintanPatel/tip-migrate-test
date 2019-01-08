// LINT_TAG 93B5589E6444BB6A66B91322FCBC1C30FB63D08CE96D595BDBC474BDB1F28C6C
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