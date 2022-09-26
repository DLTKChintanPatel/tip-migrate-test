// LINT_TAG CCAD48660418B0B248B8E6AA784FE2F17FD02B94DF32A200F0D2AC4F3F06E730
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
