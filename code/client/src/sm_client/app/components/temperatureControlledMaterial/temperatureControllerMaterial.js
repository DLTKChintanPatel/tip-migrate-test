// LINT_TAG ABD8000E0D1F694994A54C4A0BCEFB0A6F925CEA7629595CBF6B9F4344588A19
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
