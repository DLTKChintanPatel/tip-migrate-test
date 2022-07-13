// LINT_TAG 42D228B2A7D9F108089939E71C8E027B8066B8CD9974F853FA28428001622562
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
import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    tcmTransactionOut.name,
    tcmTransactionIn.name,
    tcmInventoryStatus.name,
    viewTransactions.name,
    materialAllocation.name,
    viewAllocations.name,
    tcmNotificationTemplate.name
]);
export default temperatureControllerMaterial;
