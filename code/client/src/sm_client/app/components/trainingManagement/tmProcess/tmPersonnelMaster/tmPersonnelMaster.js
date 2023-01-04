// LINT_TAG EB1E26EAD2AB87FAE1F6A421444AB46DFC985308F0A2C980976996743AAD762F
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
import Grid from '../../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let tmPersonnelMaster = angular.module('app.tmpersonnelmaster', [
    'dx',
    'grid',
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
                "abstract": true,
                "url":      '/tmpersonnelmaster',
                "template": '<tmpersonnelmaster></tmpersonnelmaster>'
            });
    })
    .directive('tmpersonnelmaster', tmBusinessUnitComponent)
    .factory('tmpersonnelmasterdomain', tmPersonnelMasterDomain.factory)
    .factory('tmpersonnelmasterservice', tmPersonnelMasterService.factory);
export default tmPersonnelMaster;
