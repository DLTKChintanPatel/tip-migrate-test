// LINT_TAG 916E0AE1A92089595E4A275AA759DCF5FD3080CF3D4816FF21F74C14662E8965
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
import viewTransactions from './viewTransactions/viewTransactions';
import viewAllocations from './viewAllocations/viewAllocations';
import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
import tcmInventoryStatus from './../codeMaintenance/inventoryStatus/inventoryStatus';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
import allocationStatus from './../codeMaintenance/allocationStatus/allocationStatus';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    tcmTransactionOut.name,
    tcmInventoryStatus.name,
    viewTransactions.name,
    materialAllocation.name,
    allocationStatus.name,
    viewAllocations.name
])
export default temperatureControllerMaterial;
