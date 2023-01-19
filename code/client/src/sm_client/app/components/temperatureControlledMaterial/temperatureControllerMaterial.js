// LINT_TAG 17388C775B5F8C55F3D27CC169A31F11DF618B907383C7413B5D9CC3AC3B7074
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMasterJS/inventoryMaster';
import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    // inventoryMaster.name,
    workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    materialAllocation.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
