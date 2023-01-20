// LINT_TAG 8A15E897AD9089FD633FF3D6B5C6A2CD23500B9061B8256ACCDE18E843CE227C
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
// import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    // workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    materialAllocation.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
