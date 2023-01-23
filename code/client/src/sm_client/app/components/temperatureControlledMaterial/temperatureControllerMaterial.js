// LINT_TAG BDEC27071D769CA1471D41BC8A5B1251179C5923214C83CDD6B2C4084A88CCB9
'use strict';

//Module linker for bundling
import angular from 'angular';

//import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
// import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    //imSetup.name,
    inventoryMaster.name,
    // workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    materialAllocation.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
