// LINT_TAG 5ACF0AFA4F804B0F0A8C789748630D794E1974B35F1E79E2576A8D423F2E7DCE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeComponent from './ncProcessReportType.component.js';
import ncProcessReportTypeDomain from './ncProcessReportType.domain';
import ncProcessReportTypeService from './ncProcessReportType.svc';
import 'angular-ui-sortable';
import ncProcessReportTypeList from './ncProcessReportTypeList/ncProcessReportTypeList';
import ncProcessReportTypeBody from './ncProcessReportTypeBody/ncProcessReportTypeBody';
import ncProcessReportTypeIntroduction from './ncProcessReportTypeIntroduction/ncProcessReportTypeIntroduction';
import ncProcessReportTypeGeneral from './ncProcessReportTypeGeneral/ncProcessReportTypeGeneral'; 

let ncProcessReportType = angular.module( 'app.ncprocessreporttype', [
    'ui.router',
    'ui.bootstrap',
    ncProcessReportTypeList.name,
    ncProcessReportTypeBody.name,
    ncProcessReportTypeIntroduction.name,
    ncProcessReportTypeGeneral.name,
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype', {
                "abstract": true,
                "url":      '/ncprocessreporttype',
                "template": '<ncprocessreporttype></ncprocessreporttype>'
            } );
    } )
    .directive( 'ncprocessreporttype', ncProcessReportTypeComponent )
    .factory( 'ncprocessreporttypedomain', ncProcessReportTypeDomain.factory )
    .factory( 'ncprocessreporttypeservice', ncProcessReportTypeService.factory );
export default ncProcessReportType;