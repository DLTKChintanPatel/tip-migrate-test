// LINT_TAG DDDA60EEBFD5094ADACC2893F8B452D6286C238B3332B00AAF48566F63AFDC7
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
import materialAllocation from './imProcess/materialAllocation/materialAllocation';
import tcmNotificationTemplate from './tcmNotificationTemplate/tcmNotificationTemplate';

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    tcmTransactionOut.name,
    tcmTransactionIn.name,
    viewTransactions.name,
    materialAllocation.name,
    viewAllocations.name,
    tcmNotificationTemplate.name
]);
export default temperatureControllerMaterial;
