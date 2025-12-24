import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { OnInit, OnDestroy, AfterViewInit, Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TestInspectDomain } from "./testInspect.domain";
import { TestInspectCommonController } from "./testInspectCommon.controller";
@Component({
    selector: 'test-inspect',
    templateUrl: './testInspect.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class TestInspectComponent extends TestInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor( public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public navigationService: NavigationService, router: Router) {
            super('testInspect', domain, tipSharedService, notificationService, navigationService, router);
        }
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

    }

}// Missing CommonModule export
