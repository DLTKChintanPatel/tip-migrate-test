import { OnInit, OnDestroy, AfterViewInit, Component } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TestInspectDomain } from "./testInspect.domain";
import { TestInspectCommonController } from "./testInspectCommon.controller";
@Component({
    selector: 'test-inspect',
    templateUrl: './testInspect.html',
    standalone: false
})
export class TestInspectComponent extends TestInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor( public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super('testInspect', domain, tipSharedService, notificationService);
        }
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

    }

}