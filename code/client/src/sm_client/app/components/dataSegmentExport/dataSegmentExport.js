// LINT_TAG CDB7FA3FA093B1B9C001912CACD64F73922BF1A5EF3E77C46D5AAF0AF097F34
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dataSegmentExportComponent from './dataSegmentExport.component'
import dataSegmentExprotService from './dataSegmentExport.svc';
import dataSegmentExportList from './dataSegmentExportList/dataSegmentExportList';
import dataSegmentExportDomain from './dataSegmentExport.domain';
import queryBuilder from './../common/queryBuilder/queryBuilder';
import tipqaUi from './../common/tipqaui/tipqaUi';

import 'angular-ui-sortable';

let dataSegmentExport = angular.module('app.datasegmentexport', [
    'ui.router',
    'ui.bootstrap',
    dataSegmentExportList.name,
    queryBuilder.name,
    tipqaUi.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegmentexport', {
                abstract: true,
                url: '/datasegmentexport',
                template: '<datasegmentexport></datasegmentexport>'
            });
    })
.directive('datasegmentexport', dataSegmentExportComponent)
.factory('dataSegmentExportDomain', dataSegmentExportDomain.factory)
.factory('dataSegmentExportService', dataSegmentExprotService.factory);

export default dataSegmentExport;
