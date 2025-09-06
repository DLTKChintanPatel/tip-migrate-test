'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { RouterOutlet, Router } from '@angular/router';

@Component({
    selector: 'dm-viewer',
    template: '<router-outlet></router-outlet>',
    standalone: true,
    imports: [RouterOutlet]
})
export class DmViewerComponent extends BaseComponentController implements OnInit, OnDestroy {
    
    constructor(public navigationService: NavigationService, public tipSharedService: TipSharedService, router: Router) {
        super("dmViewer", tipSharedService.angularDataService, navigationService, null, tipSharedService, router);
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
    imports: [CommonModule, RouterModule, DmViewerComponent],
    exports: [DmViewerComponent]
})
export class UnauthorizedDocumentViewerQueryModule {}// Missing CommonModule export
