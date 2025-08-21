'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';

@Component({
    selector: 'dm-viewer',
    template: '<router-outlet></router-outlet>',
    standalone: false
})
export class DmViewerComponent extends BaseComponentController implements OnInit, OnDestroy {
    
    constructor(public navigationService: NavigationService, public tipSharedService: TipSharedService) {
        super("dmViewer", tipSharedService.angularDataService, navigationService, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// Export the component as a module for legacy compatibility
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@NgModule({
    imports: [CommonModule, RouterModule],
    declarations: [DmViewerComponent],
    exports: [DmViewerComponent]
})
export class UnauthorizedDocumentViewerQueryModule {}// Missing CommonModule export
