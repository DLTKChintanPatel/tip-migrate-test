// LINT_TAG 38D28280486028296D0B842C264C944A4FFE9D719442FD1D92977F295F3FA90B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TmPersonnelMasterCommonController } from '../tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from '../tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { PersonnelMasterService } from './personnelMaster.svc';
import { LoginIdFindFormComponent } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PersonnelClassFindFormComponent } from '../../../../common/findFormAngular/personnelClassFindForm/personnelClassFindForm.component';
import { PersonnelTypeFindFormComponent } from '../../../../common/findFormAngular/personnelTypeFindForm/personnelTypeFindForm.component';
import { WorkCenterFindFormComponent } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipInfoDrilldownComponent } from '../../../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { InfoDrilldownRequestDTO, InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TmPersonnelMasterService } from '../tmPersonnelMaster.svc';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { TmPersonnelType } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelType.model';
import { TmPersonnelClass } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelClass.model';

@Component({
    selector: 'personnel-master',
    templateUrl: './personnelMaster.html'
})
export class PersonnelMasterComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(PersonnelTypeFindFormComponent) personnelTypeFindFormComponent: PersonnelTypeFindFormComponent;
    @ViewChild(PersonnelClassFindFormComponent) personnelClassFindFormComponent: PersonnelClassFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) tipInfoDrilldownComponent: TipInfoDrilldownComponent;
    @ViewChild("commentsTextContainer") commentsTextContainerComponent: DxHtmlEditorComponent;
    personnelMasterService: PersonnelMasterService;
    workCenterMRUValues: string[];
    findFormLoaded: {
        tiploginidfindform: boolean,
        tipworkcenterfind: boolean,
        tippersonneltypefindform: boolean,
        tippersonnelclassfindform: boolean,
    };
    
    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, personnelMasterService: PersonnelMasterService, tipSharedService: TipSharedService) {
        super( 'personnelMaster', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService);
        this.domain = tmPersonnelMasterDomain;
        this.personnelMasterService = personnelMasterService;
        this.findFormLoaded = {
            tiploginidfindform: false,
            tipworkcenterfind: false,
            tippersonneltypefindform: false,
            tippersonnelclassfindform: false,
        };
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.convertDate(this.domain.currentRecord);
        }
        if (this.domain.newRecord && !this.domain.recordEdited) {
            this.domain.currentRecord = this.getNewRecord();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.convertDate(this.domain.currentRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.domain.currentRecord = this.getNewRecord();
            this.domain.recordEdited = true;
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.convertDate(this.domain.currentRecord);
            this.domain.recordEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if ( this.domain.currentRecord.personnelId && this.domain.currentRecord.personnelId.length > 0) {
                if (this.domain.currentRecord.workCenter) {
                    this.dataService.addMRUEntry('workCenterMRU', this.domain.currentRecord.workCenter);
                }
                this.saveData(this.domain.currentRecord);
                this.domain.recordEdited = false;
            } else {
                this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_VALID_PERSONNEL_ID');
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
		this.setEditorConfig();
	}

    loginIdValModified() {
        this.domain.loginIdModified = true;
        this.domain.recordIsEdited();
    }

    openLoginIdFindFormModal() {
        this.findFormLoaded.tiploginidfindform = true;
        setTimeout(() => {
            this.loginIdFindFormComponent.showFindForm();
        }, 0);
    }
    
    loginIdFindFormGridClickOK(rowData: FindFormLoginIdDTO[]) {
        this.domain.currentRecord.loginid = rowData[0].loginId;
        this.loginIdValModified();
    }

    openWorkCenterFindFormModal() {
        this.findFormLoaded.tipworkcenterfind = true;
        setTimeout(() => {
            this.workCenterFindFormComponent.showFindForm();
        }, 0);
    }

    workCenterFindFormGridClickOK(workCenterRec?: GWorkCenter []) {
        if (workCenterRec && workCenterRec[0]) {
            this.domain.currentRecord.workCenter = workCenterRec[0].workCenter;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelTypeFindFormModal() {
        this.findFormLoaded.tippersonneltypefindform = true;
        setTimeout(() => {
            this.personnelTypeFindFormComponent.showFindForm();
        }, 0);
    }

    personnelTypeFindFormGridClickOK(selectedRows: TmPersonnelType[]) {
        if (selectedRows && selectedRows[0]) {
            this.domain.currentRecord.personnelType = selectedRows[0].personnelType;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelClassFindFormModal() {
        this.findFormLoaded.tippersonnelclassfindform = true;
        setTimeout(() => {
            this.personnelClassFindFormComponent.showFindForm();
        }, 0);
    }

    personnelClassFindFormGridClickOK(selectedRows: TmPersonnelClass[]) {
        if (selectedRows && selectedRows[0]) {
            this.domain.currentRecord.personnelClass = selectedRows[0].personnelClass;
            this.domain.recordIsEdited();
        }
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.recordIsEdited();
                }
            });
        };
        setHtmlConfigToComponent(this.commentsTextContainerComponent, editorConfig);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.tipInfoDrilldownComponent.showInfoDrilldown(caption, params);
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
