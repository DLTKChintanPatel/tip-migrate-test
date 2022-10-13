// LINT_TAG 7C1F0B8E179118FE6F9D29FAFFDFDB04603797D78EB284C7E6D5FBF85BCD027F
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
