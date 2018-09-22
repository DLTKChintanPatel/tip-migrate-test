// LINT_TAG 499DF88214A4F9FB55608FA8803FBF8A5C118D76DB0AB269A271EC62F8DE6949
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeListComponent from './ncProcessReportTypeList.component';
import ncProcessReportTypeListService from './ncProcessReportTypeList.svc';

let ncprocessreporttypelist = angular.module( 'ncprocessreporttypelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypelist', {
                //"abstract": true,
                "url":      '/ncprocessreporttypelist',
                "template": '<ncprocessreporttypelist></ncprocessreporttypelist>'
            } );
    } )
    .directive( 'ncprocessreporttypelist', ncProcessReportTypeListComponent )
    .factory( 'ncProcessReportTypeListService', ncProcessReportTypeListService.factory );
export default ncprocessreporttypelist;