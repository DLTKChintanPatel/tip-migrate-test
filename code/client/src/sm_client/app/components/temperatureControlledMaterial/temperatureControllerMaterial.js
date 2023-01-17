// LINT_TAG 3890E80C5F2DC5AF8D81FCCC9A42AA638803354D2328C9C40ACA20D2758FCDAD
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
import viewTransactions from './viewTransactions/viewTransactions';
import viewAllocations from './viewAllocations/viewAllocations';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    viewTransactions.name,
    materialAllocation.name,
    viewAllocations.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
