'use strict';

//Module linker for bundling
import angular from 'angular';

import imSetup from './imSetup/imSetup';
import inventoryMaster from './inventoryMaster/inventoryMaster';
import workorderRelation from './tcmWorkOrderRelation/tcmWorkOrderRelation';
import viewTransactions from './viewTransactions/viewTransactions';
import tcmTransactionOut from './tcmTransactionOut/tcmTransactionOut';
import tcmInventoryStatus from './../codeMaintenance/inventoryStatus/inventoryStatus'

let temperatureControllerMaterial = angular.module('app.temperaturecontrollermaterial', [
    imSetup.name,
    inventoryMaster.name,
    workorderRelation.name,
    tcmTransactionOut.name,
    tcmInventoryStatus.name,
    viewTransactions.name
])
export default temperatureControllerMaterial;
