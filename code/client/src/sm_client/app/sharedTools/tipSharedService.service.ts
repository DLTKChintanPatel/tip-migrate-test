import { Injectable, Inject, Injector } from '@angular/core';
// MIGRATION: NavigationService restored for production compatibility
import { NavigationService } from '../services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipHelpModalService } from '../components/common/modalHelpDocAngular/tipHelpModal.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';
import { AppDomain } from '../app.domain';
import { PinAuthModalService } from '../components/pinAuthModal/pinAuthModal.service';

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
   * @param navigationService Angular Router NavigationService to handle state transition
   * @param angularDataService Angular AngularDataService for communicating with the server
   * @param tipHelpModalService Service to display help modal
   * @param stateInfoService Service that holds state transition information
   * @param messageDialogBoxService Previous AngularJS MessageDialogBoxService is now migrated to Angular 13 named messageDialogBoxService
   * @param appDomain A global domain which is used to subscribe or broadcast to events globally
   * @param injector Angular Injector for accessing services
   */
    constructor(public angularDataService: AngularDataService,
      public  navigationService : NavigationService,
      public tipHelpModalService: TipHelpModalService,
      public stateInfoService: StateInfoService,
      public messageDialogBoxService: MessageDialogBoxService,
      public appDomain: AppDomain,
      public injector: Injector,
      public pinAuthModalService: PinAuthModalService) {
    }
}
