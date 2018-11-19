// LINT_TAG 1201561F74F0770E931483F80A9CA4A988EA9C5B211679C47830EFFAB7462625
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caProcessReportTypeComponent from './caProcessReportType.component';
import caProcessReportTypeService from './caProcessReportType.svc';
import caProcessReportTypeDomain from './caProcessReportType.domain';
import caProcessReportTypeList from './caProcessReportTypeList/caProcessReportTypeList'
import caProcessReportTypeGeneral from './caProcessReportTypeGeneral/caProcessReportTypeGeneral';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let caProcessReportType = angular.module('app.caProcessReportType', [
        'ui.router',
        'ui.bootstrap',
        caProcessReportTypeList.name,
        caProcessReportTypeGeneral.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype', {
                abstract: true,
                url: '/caprocessreporttype',
                template: '<caprocessreporttype></caprocessreporttype>'
            });
    })
    .directive('caprocessreporttype', caProcessReportTypeComponent)
    .factory('caProcessReportTypeDomain', caProcessReportTypeDomain.factory)
    .factory('caProcessReportTypeService', caProcessReportTypeService.factory)
    
export default caProcessReportType;