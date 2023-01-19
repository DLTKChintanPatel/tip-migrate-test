// LINT_TAG 49406A782B91254F17570439BF23B4ADD3EB909CDC5DBC4350E4525DF037FE49
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
// import workorderRelation from './tcmWorkOrderRelationJS/tcmWorkOrderRelation';
import viewAllocations from './viewAllocations/viewAllocations';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    // workorderRelation.name,
    // tcmTransactionOut.name,
    tcmTransactionIn.name,
    materialAllocation.name,
    viewAllocations.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
