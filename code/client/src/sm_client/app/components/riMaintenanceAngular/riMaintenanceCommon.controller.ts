'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import lodash from 'lodash';
import BaseComponentController from '../baseComponent.controller';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { ReceivingInspectionService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';

export class riMaintenanceCommonController extends BaseComponentController {
    constructor(name, receivingInspectionService: ReceivingInspectionService,
        riMaintenanceDomain: RiMaintenanceDomain, tipSharedService: TipSharedService) {
        super("riMaintenanceCommon", tipSharedService.dataService, tipSharedService.uiRouter, riMaintenanceDomain, tipSharedService);
    }
}