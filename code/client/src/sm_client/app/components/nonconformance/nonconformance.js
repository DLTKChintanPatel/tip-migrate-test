'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import nonconformanceComponent from './nonconformance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import ncList from './ncList/ncList';
import ncIdentification from './ncIdentification/ncIdentification';
// import caCauseCorrectiveAction from './caCauseCorrectiveAction/caCauseCorrectiveAction';
// import caClosure from './caClosure/caClosure';
import ncDiscrepancy from './ncDiscrepancy/ncDiscrepancy';
// import caFollowUp from './caFollowUp/caFollowUp';
/// // import tcDetailConfiguration from './tcDetailConfiguration/tcDetailConfiguration';
/// import auditResult from './auditResult/auditResult';
import nonconformanceDomain from './nonconformance.domain';
import 'angular-ui-sortable';

let nonconformance = angular.module('app.nonconformance', [
    'ui.router',
    'ui.bootstrap',
     ncList.name,
     ncIdentification.name,
     ncDiscrepancy.name,
    //  caCauseCorrectiveAction.name,
    //  caClosure.name,
    //  caDiscrepancy.name,
    //  caFollowUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance', {
                abstract: true,
                url: '/nonconformance',
                template: '<nonconformance></nonconformance>'
            });
    })
.directive('nonconformance', nonconformanceComponent)
// .factory('auditProcessService', auditProcessService.factory)
.factory('nonconformancedomain', nonconformanceDomain.factory);
export default nonconformance;