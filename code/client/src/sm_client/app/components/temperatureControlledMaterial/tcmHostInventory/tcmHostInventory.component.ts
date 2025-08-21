import { Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcmHostInventoryDomain } from './tcmHostInventory.domain';
import { TcmHostInventoryCommonController } from './tcmHostInventoryCommon.controller';

@Component({
    selector: 'tcm-host-inventory',
    templateUrl: './tcmHostInventory.html',
    standalone: false
})
export class TcmHostInventory extends TcmHostInventoryCommonController {
    constructor(domain: TcmHostInventoryDomain, tipSharedService: TipSharedService) {
        super('tcmHostInventory', domain, tipSharedService);
    }
}// Missing CommonModule export
