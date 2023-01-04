// LINT_TAG 8EBBB6D3FB0039E5FF9D03AC50BD9F4FCC0CE43D890E77768566CB2876B2EF65
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm';
import eventsPartNumberRelationComponent from './eventsPartNumberRelation.component';
import eventsPartNumberRelationService from './eventsPartNumberRelation.svc';

let eventsPartNumberRelation = angular.module('eventsPartNumberRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', dataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events.eventspartnumberrelation', {
                "url":      '/eventpartnumberrelation',
                "template": '<eventpartnumberrelation></eventpartnumberrelation>',
            });
    })
    .directive('eventpartnumberrelation', eventsPartNumberRelationComponent)
    .factory('eventsPartNumberRelationService', eventsPartNumberRelationService.factory);

export default eventsPartNumberRelation;