// LINT_TAG E74BBA253289CE7FF97712501B1BC92C8BA58F151E7976C2550E7AB31549502B
'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
// import inventoryMaster from './inventoryMaster/inventoryMaster';
// import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
// import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
// import tcmTransactionIn from './tcmTransactionIn/tcmTransactionIn';
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
// import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';
import tcmHostInventory from './tcmHostInventory/tcmHostInventory';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    // inventoryMaster.name,
    // workorderRelation.name,
    // tcmTransactionOut.name,
    // tcmTransactionIn.name,
    materialAllocation.name,
    //tcmNotificationTemplate.name,
    tcmHostInventory.name
]);
export default temperatureControllerMaterial;
