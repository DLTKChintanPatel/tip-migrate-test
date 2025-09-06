'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../../baseComponent.controller';

@Component({
    selector: 'dm-viewer-list',
    template: '<div>Document Viewer List</div>',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class DmViewerListComponent extends BaseComponentController implements OnInit, OnDestroy {
    
    constructor(public navigationService: NavigationService, public tipSharedService: TipSharedService, router: Router) {
        super("dmViewerList", tipSharedService.angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// Export the component as a module for legacy compatibility
@NgModule({
    imports: [CommonModule, DmViewerListComponent],
    exports: [DmViewerListComponent]
})
export class TipTreeListModule {}// Missing CommonModule export
