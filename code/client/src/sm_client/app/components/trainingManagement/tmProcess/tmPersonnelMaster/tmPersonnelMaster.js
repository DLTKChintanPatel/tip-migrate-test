// LINT_TAG D0AC555270FFB16FA7CC33E5289FB3FD6AF41C25E706B15BA75A61468C2679AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmBusinessUnitComponent from './tmPersonnelMaster.component';
import 'angular-sanitize';
import tmPersonnelMasterService from './tmPersonnelMaster.svc';
import tmPersonnelMasterQuery from './tmPersonnelMasterQuery/tmPersonnelMasterQuery';
import tmPersonnelMasterList from './tmPersonnelMasterList/tmPersonnelMasterList';
import tmBusinessUnit from './tmBusinessUnit/tmBusinessUnit';
/* import tmScheduling from './tmScheduling/tmScheduling'; */
import tmPersonnelMasterDomain from './tmPersonnelMaster.domain';

import 'angular-ui-sortable';

let tmPersonnelMaster = angular.module('app.tmpersonnelmaster', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelMasterQuery.name,
    tmPersonnelMasterList.name,
    tmBusinessUnit.name,
    /* tmScheduling.name */
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster', {
                abstract: true,
                url: '/tmpersonnelmaster',
                // params: {
                //     accessType: null,
                // },
                template: '<tmpersonnelmaster></tmpersonnelmaster>'
            });
    })
.directive('tmpersonnelmaster', tmBusinessUnitComponent)
.factory('tmpersonnelmasterdomain', tmPersonnelMasterDomain.factory)
.factory('tmpersonnelmasterservice', tmPersonnelMasterService.factory)
export default tmPersonnelMaster;
