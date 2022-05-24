'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woNotesComponent from './woNotes.component';
import woNotesService from './woNotes.svc';

let woNotes = angular.module('woNotes', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.wonotes', {
                url: '/wonotes',
                template: '<wonotes></wonotes>'
            });
    })
.directive('wonotes', woNotesComponent)
.factory('woNotesService', woNotesService.factory);

export default woNotes;