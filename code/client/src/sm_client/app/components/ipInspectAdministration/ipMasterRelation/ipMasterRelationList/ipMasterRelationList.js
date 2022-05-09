// LINT_TAG AE092F025ABFC570A26CD360B5E0A4E896A9DDDD8B3271E9A0C023BF0CE31370
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMasterRelationListComponent from './ipMasterRelationList.component';
import ipMasterRelationListService from './ipMasterRelationList.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let ipMasterRelationList = angular.module('ipMasterRelationList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmasterrelation.ipmasterrelationlist', {
                url: '/ipmasterrelationlist',
                template: '<ipmasterrelationlist></ipmasterrelationlist>',
            });
    })
.directive('ipmasterrelationlist', ipMasterRelationListComponent)
.factory('ipMasterRelationListService', ipMasterRelationListService.factory);

export default ipMasterRelationList;