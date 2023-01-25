// 'use strict';
// import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// import { AmTypeService } from './../amType.service';
// import { AmTypeDomain } from './../amType.domain';
// import { AmTypeActivationService } from './amTypeActivation.service';
// import { AmTypeCommonController } from './../amTypeComon.controller';
// import { Component, OnDestroy, OnInit } from "@angular/core";
// import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

// @Component({
//     selector: 'am-type-activation',
//     templateUrl: './amTypeActivation.html' 
// })
// export class AmTypeActivationComponent extends AmTypeCommonController implements OnInit, OnDestroy {
//     frequencyTypeList: string[];

//     constructor(private amTypeActivationService: AmTypeActivationService, public domain: AmTypeDomain, 
//         public tipSharedService: TipSharedService, public amTypeService: AmTypeService) {
//         super("amTypeActivation", domain, tipSharedService, amTypeService);
//     }
    
//     ngOnInit(): void {
//         super.onInit();
//         this.frequencyTypeList = [ 'D', 'W', 'M', 'Y' ];
//     }

//     ngOnDestroy(): void {
//         super.onDestroy();
//     }


//     openNotificationTemplateFindForm(dataField) {
//         this.templateFindFormDataField = dataField;
//         openNotificationTemplateFindForm(this, 'AM');
//     }

//     notificationTemplateGridClickOK(template) {
//         if (template) {
//             this.domain.currentSelectedRecord.amTypeExt[this.templateFindFormDataField] = template.description;
//             this.dataChanged();
//         }
//     }
// }