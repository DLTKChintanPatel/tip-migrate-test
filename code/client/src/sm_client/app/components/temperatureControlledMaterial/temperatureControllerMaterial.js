// LINT_TAG DC1C05BA6DD31FA35490DC64A83B686DA999FF63EFB0F29026152CC5E1D52502
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
import viewTransactions from './viewTransactions/viewTransactions';
import viewAllocations from './viewAllocations/viewAllocations';
import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import tcmInventoryStatus from './../codeMaintenance/inventoryStatus/inventoryStatus';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
import allocationStatus from './../codeMaintenance/allocationStatus/allocationStatus';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    tcmTransactionOut.name,
    tcmTransactionIn.name,
    tcmInventoryStatus.name,
    viewTransactions.name,
    materialAllocation.name,
    allocationStatus.name,
    viewAllocations.name
])
export default temperatureControllerMaterial;
