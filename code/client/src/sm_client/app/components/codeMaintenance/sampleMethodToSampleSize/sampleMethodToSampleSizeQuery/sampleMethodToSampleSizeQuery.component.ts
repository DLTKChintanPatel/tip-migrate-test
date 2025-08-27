// LINT_TAG B6EFE20AA5E672EFF23F26586FF3B54F09187C67BA71E0A94198129CE6A7500F
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SampleMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipTriStateCheckbox } from 'src/sm_client/app/types/tipBasicTypes';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getStringValueForTriStateCheckbox } from 'src/sm_client/app/utils/tipUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { ToolTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SampleMethodToSampleSizeDomain } from '../sampleMethodToSampleSize.domain';
import { SampleMethodToSampleSizeCommonController } from '../sampleMethodToSampleSizeCommon.controller';
import { SampleMethodToSampleSizeQueryService } from './sampleMethodToSampleSizeQuery.service';

@Component({
    selector: 'sample-method-to-sample-size-query',
    templateUrl: './sampleMethodToSampleSizeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class SampleMethodToSampleSizeQuery extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeQueryService: SampleMethodToSampleSizeQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    appliesToRi: TipTriStateCheckbox;
    appliesToIp: TipTriStateCheckbox;

    skillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    toolTypeFindFormComponent = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();

    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormComponentInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindFormComponent.componentSetter(element);
    }
    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormComponentInit(element: ToolTypeFindFormComponent) {
        this.toolTypeFindFormComponent.componentSetter(element);
    }

    constructor(sampleMethodToSampleSizeQueryService: SampleMethodToSampleSizeQueryService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super('sampleMethodToSampleSizeQuery', sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeQueryService = sampleMethodToSampleSizeQueryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    activate(): void {
        super.activate();
    }

    queryOk(): void {
        this.domain.query.appliesToIp = getStringValueForTriStateCheckbox(this.appliesToIp);
        this.domain.query.appliesToRi = getStringValueForTriStateCheckbox(this.appliesToRi);
        let params: SampleMethodListRequestDTO = {
            "planCode":     this.domain.query.planCode,
            "planName":     this.domain.query.planName,
            "appliesToRi":  this.domain.query.appliesToRi,
            "appliesToIp":  this.domain.query.appliesToIp,
            "businessUnit": this.userData.businessUnit
        };
        this.sampleMethodToSampleSizeQueryService.getFullSampleMethodListForCodeMaintenance(params)
        .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.firstLoad = true;
                this.domain.originalGridData = data.sampleMethodList;
                this.domain.currentSelectedIndex = -1;
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.navToListTab();
            }
        });
    }

    queryClear(): void {
        this.domain.query = {};
        this.appliesToIp = undefined;
        this.appliesToRi = undefined;
    }

}
