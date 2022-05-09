// LINT_TAG 25F583952D069CB5804B1A9BB88C6667BD2C4CAC2459C2A92B72A1D32FBD78A5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm';
import eventsSegmentRelationComponent from './eventsSegmentRelation.component';
import eventsSegmentRelationService from './eventsSegmentRelation.svc';

let eventsSegmentRelation = angular.module('eventsSegmentRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', dataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events.eventssegmentrelation', {
                "url":      '/eventssegmentrelation',
                "template": '<eventssegmentrelation></eventssegmentrelation>',
            });
    })
    .directive('eventssegmentrelation', eventsSegmentRelationComponent)
    .factory('eventsSegmentRelationService', eventsSegmentRelationService.factory);

export default eventsSegmentRelation;