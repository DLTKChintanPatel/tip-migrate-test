// LINT_TAG 740682870A03B1C47FA5DB2EBF6F7DA39ED1F5ECF844B4B33788F3BF54A97E4C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import gtMasterComponent from './gtMaster.component';
import 'angular-sanitize';
import gtMasterService from './gtMaster.svc';
import gtMasterDomain from './gtMaster.domain';
import gtMasterGridView from './gtMasterGridview/gtMasterGridview';
import gtMasterIdentification from './gtMasterIdentification/gtMasterIdentification';
//import gtMasterQuery from './gtMasterQuery/gtMasterQuery';
import gtMasterCalibration from './gtMasterCalibration/gtMasterCalibration';
import gtMasterToolStatus from './gtMasterToolStatus/gtMasterToolStatus';
import gtmasterRevisionHistory from './gtMasterRevisionHistory/gtMasterRevisionHistory';
import gtMasterToolUsage from './gtMasterToolUsage/gtMasterToolUsage';
import gtMasterViewTransaction from './gtMasterViewTransaction/gtMasterViewTransaction';
import gtMasterStockRoomLocation from './gtMasterStockRoomLocation/gtMasterStockRoomLocation';

import gtMasterTestStation from './gtMasterTestStation/gtMasterTestStation';
import gtMasterStandardToolNumberRelation from './gtMasterStandardToolNumberRelation/gtMasterStandardToolNumberRelation';
import gtMasterPreventiveMaintenance from './gtMasterPreventiveMaintenance/gtMasterPreventiveMaintenance';

import gtMasterPropertyRecord from './gtMasterPropertyRecord/gtMasterPropertyRecord';
import 'angular-ui-sortable';

let gtMaster = angular.module('app.gtmaster', [
    'ui.router',
    'ui.bootstrap',
    gtMasterGridView.name,
    gtMasterIdentification.name,
    gtMasterToolStatus.name,
    gtMasterCalibration.name,
    gtMasterPropertyRecord.name,
    gtMasterTestStation.name,
    gtMasterStandardToolNumberRelation.name,
    gtMasterPreventiveMaintenance.name,
    gtmasterRevisionHistory.name,
    gtMasterToolUsage.name,
    gtMasterViewTransaction.name,
    gtMasterStockRoomLocation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gtmaster', {
                "abstract": true,
                "url":      '/gtmaster',
                "params":   {
                    "accessType": null,
                },
                "template": '<gtmaster></gtmaster>'
            });
    })
    .directive('gtmaster', gtMasterComponent)
    .factory('gtmasterdomain', gtMasterDomain.factory)
    .factory('gtmasterservice', gtMasterService.factory);
export default gtMaster;
