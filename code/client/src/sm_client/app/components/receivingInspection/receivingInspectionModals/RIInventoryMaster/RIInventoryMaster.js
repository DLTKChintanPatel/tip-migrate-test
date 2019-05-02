// LINT_TAG 171314EDB34366F237FFF8F450739EB82F84533EEBCEC66968B0F2A1E53A578F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RIInventoryMasterComponent from './RIInventoryMaster.component';
import RIInventoryMasterService from './RIInventoryMaster.svc';

let RIInventoryMaster = angular.module('RIInventoryMaster', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .directive('riinventorymaster', RIInventoryMasterComponent)
    .factory('RIInventoryMasterService', RIInventoryMasterService.factory);

export default RIInventoryMaster;
