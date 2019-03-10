// LINT_TAG 2406C76EBF942FF1AEEE5CB5909513F11BFB0F087446D6976F16084061CFE932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import snProcReportTypeComponent from './snProcReportType.component.js';
import snProcReportTypeDomain from './snProcReportType.domain.js';
import snProcReportTypeService from './snProcReportType.svc.js';
import 'angular-ui-sortable';
import snProcReportTypeList from './snProcReportTypeList/snProcReportTypeList.js';
import snProcReportTypeGeneral from './snProcReportTypeGeneral/snProcReportTypeGeneral.js';
import snProcReportTypeBody from './snProcReportTypeBody/snProcReportTypeBody.js';


let snProcReportType = angular.module( 'app.snprocreporttype', [
    'ui.router',
    'ui.bootstrap',
    snProcReportTypeList.name,
    snProcReportTypeGeneral.name,
    snProcReportTypeBody.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.snprocreporttype', {
                "abstract": true,
                "url":      '/snprocreporttype',
                "template": '<snprocreporttype></snprocreporttype>'
            } );
    } )
    .directive( 'snprocreporttype', snProcReportTypeComponent )
    .factory( 'snprocreporttypedomain', snProcReportTypeDomain.factory )
    .factory( 'snprocreporttypeservice', snProcReportTypeService.factory );
export default snProcReportType;
