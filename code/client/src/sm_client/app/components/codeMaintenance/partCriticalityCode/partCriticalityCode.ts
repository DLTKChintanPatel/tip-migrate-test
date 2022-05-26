// LINT_TAG 404CC87C7EE54AD854D1F596154C3816BF42CAFB8C428E9580ED23F313A80383
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partCriticalityCodeComponent from './partCriticalityCode.component';
import 'angular-sanitize';
//import partCriticalityCodeQuery from './partCriticalityCodeQuery/partCriticalityCodeQuery';
//import partCriticalityCodeList from './partCriticalityCodeList/partCriticalityCodeList';
//import partCriticalityCodeFormView from './partCriticalityCodeFormView/partCriticalityCodeFormView';
import partCriticalityCodeService from './partCriticalityCode.svc';
import partCriticalityCodeDomain from './partCriticalityCode.domain';

import 'angular-ui-sortable';
import { PartCriticalityCodeQuery } from './partCriticalityCodeQuery/partCriticalityCodeQuery.component';
import { PartCriticalityCodeFormView } from './partCriticalityCodeFormView/partCriticalityCodeFormView.component';
import {downgradeComponent} from '@angular/upgrade/static';
import { PartCriticalityCodeList } from './partCriticalityCodeList/partCriticalityCodeList.component';

let partCriticalityCode = angular.module('partCriticalityCode', [
    'ui.router',
    'ui.bootstrap',
    // partCriticalityCodeQuery.name,
    // partCriticalityCodeList.name,
    //partCriticalityCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partcriticalitycode', {
                abstract: true,
                url: '/partcriticalitycode',
                template: '<partcriticalitycode></partcriticalitycode>'
            });
    })
.directive('partcriticalitycode', partCriticalityCodeComponent)
.directive('partCriticalityCodeQuery', downgradeComponent({component: PartCriticalityCodeQuery}))
.directive('partCriticalityCodeQuery', downgradeComponent({component: PartCriticalityCodeFormView}))
.directive('partCriticalityCodeList', downgradeComponent({component: PartCriticalityCodeList}))
.factory('partCriticalityCodeDomain', partCriticalityCodeDomain.factory)
.factory('partCriticalityCodeService', partCriticalityCodeService.factory)
export default partCriticalityCode;
