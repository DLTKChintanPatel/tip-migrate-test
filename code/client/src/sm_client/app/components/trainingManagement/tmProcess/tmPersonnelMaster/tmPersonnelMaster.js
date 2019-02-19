// LINT_TAG C61B760A02B2769AE2A8D8991AB488AA855ED583208BF3EEBCA1D85016D6A616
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
import personnelMaster from './personnelMaster/personnelMaster'; 
import tmPersonnelMasterDomain from './tmPersonnelMaster.domain';
import personnelToSkillRelPrompt from '../../../common/personnelToSkillRelPrompt/personnelToSkillRelPrompt';


import 'angular-ui-sortable';

let tmPersonnelMaster = angular.module('app.tmpersonnelmaster', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelMasterQuery.name,
    tmPersonnelMasterList.name,
    tmBusinessUnit.name,
    personnelMaster.name,
    personnelToSkillRelPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster', {
                abstract: true,
                url: '/tmpersonnelmaster',
                template: '<tmpersonnelmaster></tmpersonnelmaster>'
            });
    })
.directive('tmpersonnelmaster', tmBusinessUnitComponent)
.factory('tmpersonnelmasterdomain', tmPersonnelMasterDomain.factory)
.factory('tmpersonnelmasterservice', tmPersonnelMasterService.factory)
export default tmPersonnelMaster;
