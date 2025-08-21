import { OnInit, OnDestroy, AfterViewInit, Component } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TestInspectDomain } from "./testInspect.domain";
import { TestInspectCommonController } from "./testInspectCommon.controller";
@Component({
    selector: 'test-inspect',
    templateUrl: './testInspect.html',
    standalone: false
})
export class TestInspectComponent extends TestInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor( public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public navigationService: NavigationService) {
            super('testInspect', domain, tipSharedService, notificationService, navigationService);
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
