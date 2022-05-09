// LINT_TAG AE092F025ABFC570A26CD360B5E0A4E896A9DDDD8B3271E9A0C023BF0CE31370
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riMasterRelationListComponent from './riMasterRelationList.component';
import riMasterRelationListService from './riMasterRelationList.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let riMasterRelationList = angular.module('riMasterRelationList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationlist', {
                url: '/rimasterrelationlist',
                template: '<rimasterrelationlist></rimasterrelationlist>',
            });
    })
.directive('rimasterrelationlist', riMasterRelationListComponent)
.factory('riMasterRelationListService', riMasterRelationListService.factory);

export default riMasterRelationList;