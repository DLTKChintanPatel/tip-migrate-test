// LINT_TAG 261728C75BC061310708368C859C8C5608B08F2BECDEB23395A7B379166A2D14
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmListService from './dmList.svc';
import dmListComponent from './dmList.component';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import copyMultiNcForm from '../../../common/copyMultiNcForm/copyMultiNcForm';

let dmList = angular.module('dmList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform', 'copymultincform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmlist', {
                url: '/dmlist',
                template: '<dmlist></dmlist>'
            });
    })
.directive('dmlist', dmListComponent)
.factory('dmListService', ['$compile', dmListService.factory]);

export default dmList;