// LINT_TAG 4A07FB82858150814D280A7A8A184C44ED9A6F12B0ACDD5B116C8CE315294DA5
'use strict';

//Module linker for bundling
import angular from 'angular';

//import imSetup from './imSetup/imSetup';
// import inventoryMaster from './inventoryMaster/inventoryMaster';
// import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
// import materialAllocation from './imProcess/materialAllocation/materialAllocation.state';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
// import tcmHostInventory from './tcmHostInventory/tcmHostInventory.state';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    //imSetup.name,
    //inventoryMaster.name,
    // workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    // materialAllocation.name,
    //tcmNotificationTemplate.name,
    // tcmHostInventory.name
]);
export default temperatureControllerMaterial;
