// LINT_TAG 2F0D321B8801BE911DA9BED3AAE1D116C8866901CBBE7B0A400BA3C1C0278A2A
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
import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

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
    viewAllocations.name,
    tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
