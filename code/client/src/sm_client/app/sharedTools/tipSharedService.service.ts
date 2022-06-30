import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { Injectable, Inject } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipHelpModalService } from 'src/sm_client/app/components/common/modalHelpDocAngular/tipHelpModal.service';

// SharedService to be used commonly across the application.
// Deprecated: AngularJS dataService will be removed in future
// Deprecated: AngularJS rootScope will be removed in future
// AngularJS MessageDialogBoxService will be replaced with Angular MessageDialogBoxService in future.
@Injectable({
  providedIn: 'root'
})
export class TipSharedService {
    constructor(public dataService: DataService, @Inject('$rootScope') public rootScope: any, 
      public messageDialogBoxService: MessageDialogBoxService, public  uiRouter : UIRouter, 
      public angularDataService: AngularDataService, public tipHelpModalService: TipHelpModalService) {
    }
}
