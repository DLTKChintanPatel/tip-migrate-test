import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { Injectable, Inject } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipHelpModalService } from 'src/sm_client/app/components/common/modalHelpDocAngular/tipHelpModal.service';
import { StateInfoService } from '../common/stateInfoService/stateInfoService.service';
import { MessageDialogBoxAngularService } from '../components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { AppDomain } from '../app.domain';

@Injectable({
  providedIn: 'root'
})
/**
 * SharedService to be used commonly across the application.
 */
export class TipSharedService {
  /**
   * 
   * @param dataService deprecated: AngularJS dataService will be removed in future
   * @param rootScope deprecated: AngularJS dataService will be removed in future
   * @param messageDialogBoxService to be modified: AngularJS MessageDialogBoxService will be replaced with Angular MessageDialogBoxService in future.
   * @param uiRouter Routing Service to handle state transition
   * @param angularDataService Angular DataService for communicating with the server
   * @param tipHelpModalService Service to display help modal
   * @param stateInfoService Service that holds state transition information
   * @param messageDialogBoxAngularService Previous AngularJS MessageDialogBoxService is now migrated to Angular 13 named messageDialogBoxAngularService
   * @param appDomain A global domain which is used to subscribe or broadcast to events globally
   */
    constructor(public dataService: DataService, @Inject('$rootScope') public rootScope: any, 
      public messageDialogBoxService: MessageDialogBoxService, public  uiRouter : UIRouter, 
      public angularDataService: AngularDataService, public tipHelpModalService: TipHelpModalService,
      public stateInfoService: StateInfoService,
      public messageDialogBoxAngularService: MessageDialogBoxAngularService, 
      public appDomain: AppDomain) {
    }
}
