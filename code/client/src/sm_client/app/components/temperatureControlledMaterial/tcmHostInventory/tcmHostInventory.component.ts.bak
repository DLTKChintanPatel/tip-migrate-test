import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcmHostInventoryDomain } from './tcmHostInventory.domain';
import { TcmHostInventoryCommonController } from './tcmHostInventoryCommon.controller';

@Component({
    selector: 'tcm-host-inventory',
    templateUrl: './tcmHostInventory.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class TcmHostInventory extends TcmHostInventoryCommonController {
    constructor(domain: TcmHostInventoryDomain, tipSharedService: TipSharedService) {
        super('tcmHostInventory', domain, tipSharedService);
    }
}// Missing CommonModule export
