// LINT_TAG D732BDF7E384EAE2577C81CDECF0CB4DD3CFD83F6D41ED0D3753F7362E1A67A8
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
    gtMasterToolUsage.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gtmaster', {
                abstract: true,
                url: '/gtmaster',
                params: {
                    accessType: null,
                },
                template: '<gtmaster></gtmaster>'
            });
    })
.directive('gtmaster', gtMasterComponent)
.factory('gtmasterdomain', gtMasterDomain.factory)
.factory('gtmasterservice', gtMasterService.factory);
export default gtMaster;