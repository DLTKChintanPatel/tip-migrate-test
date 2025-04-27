import { Injectable, Inject } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipHelpModalService } from 'src/sm_client/app/components/common/modalHelpDocAngular/tipHelpModal.service';
import { StateInfoService } from '../common/stateInfoService/stateInfoService.service';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';
import { AppDomain } from '../app.domain';
import { TimeoutManagerService } from "src/sm_client/app/common/TimeoutManagerService/timeout-manager.service";

@Injectable({
  providedIn: 'root'
})
/**
 * SharedService to be used commonly across the application.
 */
export class TipSharedService {
  /**
   * 
   * @param angularDataService deprecated: AngularJS angularDataService will be removed in future
   * @param rootScope deprecated: AngularJS angularDataService will be removed in future
   * \@param uiRouter Routing Service to handle state transition
   * @param angularDataService Angular AngularDataService for communicating with the server
   * @param tipHelpModalService Service to display help modal
   * @param stateInfoService Service that holds state transition information
   * @param messageDialogBoxService Previous AngularJS MessageDialogBoxService is now migrated to Angular 13 named messageDialogBoxService
   * @param appDomain A global domain which is used to subscribe or broadcast to events globally
   */
    constructor(public angularDataService: AngularDataService,
      public  uiRouter : UIRouter, 
      public tipHelpModalService: TipHelpModalService,
      public stateInfoService: StateInfoService,
      public messageDialogBoxService: MessageDialogBoxService,
      public appDomain: AppDomain, 
      public timeoutManagerService: TimeoutManagerService) {
    }
}
