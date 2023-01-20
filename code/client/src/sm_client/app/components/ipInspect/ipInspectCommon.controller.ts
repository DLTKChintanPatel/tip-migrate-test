import lodash from "lodash";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName} from "../baseComponent.controller";
import IpInspectDomain from "./ipInspect.domain";
import { IpInspectService } from "./ipInspect.service";
import $log from 'hlog';

export class NonconformanceCommonController extends BaseComponentController {
    
    //This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
    //Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.

	constructor(public name: string, public domain: IpInspectDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public nonconformanceService: IpInspectService) {
		
			super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.activate();
        // if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
        //     this.scope.$emit('SFE_SPLITTER_LOAD');
        // }
	}


    activate () {
        $log.info( "IpInspectStateController activate" );
        super.activate();
    }
}