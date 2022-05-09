'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import tmSetupEscalationComponent from './tmSetupEscalation.component';
import tmSetupEscalationService from './tmSetupEscalation.svc';
import personnelIdFindForm from '../../../../common/personnelIdFindForm/personnelIdFindForm';

let tmSetupEscalation = angular.module('tmSetupEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'personnelidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsetup.tmsetupescalation', {
                "url":      '/tmsetupescalation',
                "template": '<tmsetupescalation></tmsetupescalation>'
            });
    })
    .directive('tmsetupescalation', tmSetupEscalationComponent)
    .factory('tmSetupEscalationService', tmSetupEscalationService.factory);

export default tmSetupEscalation;