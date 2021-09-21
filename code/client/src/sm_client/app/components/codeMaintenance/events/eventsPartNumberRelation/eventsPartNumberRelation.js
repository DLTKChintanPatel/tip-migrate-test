// LINT_TAG 5E6985EFB02E40D5B02AA6C65A0BC53F575C503F2CF46EE01E7AA8A6798505D5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
            .state('app.codemaintenance.events.eventpartnumberrelation', {
                "url":      '/eventpartnumberrelation',
                "template": '<eventpartnumberrelation></eventpartnumberrelation>',
            });
    })
    .directive('eventpartnumberrelation', eventsPartNumberRelationComponent)
    .factory('eventsPartNumberRelationService', eventsPartNumberRelationService.factory);

export default eventsPartNumberRelation;