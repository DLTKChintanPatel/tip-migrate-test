'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelMasterCommonController } from '../tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from '../tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { PersonnelMasterService } from './personnelMaster.svc';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PersonnelClassFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/personnelClassFindForm/personnelClassFindForm.component';
import { PersonnelTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/personnelTypeFindForm/personnelTypeFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { InfoDrilldownRequestDTO, InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TmPersonnelMasterService } from '../tmPersonnelMaster.svc';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { TmPersonnelType } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelType.model';
import { TmPersonnelClass } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelClass.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'personnel-master',
    templateUrl: './personnelMaster.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        LoginIdFindFormComponent,
        PersonnelClassFindFormComponent,
        PersonnelTypeFindFormComponent,
        WorkCenterFindFormComponent,
        TipInfoDrilldownComponent,
        TipTrueFalseValueDirective
    ],
})
export class PersonnelMasterComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    personnelTypeFindFormComponent = new LazyLoadedChildHelper<PersonnelTypeFindFormComponent>();
    personnelClassFindFormComponent = new LazyLoadedChildHelper<PersonnelClassFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(e);
    }
    @ViewChild(PersonnelTypeFindFormComponent) set personnelTypeFindFormInit(e: PersonnelTypeFindFormComponent) {
        this.personnelTypeFindFormComponent.componentSetter(e);
    }
    @ViewChild(PersonnelClassFindFormComponent) set personnelClassFindFormInit(e: PersonnelClassFindFormComponent) {
        this.personnelClassFindFormComponent.componentSetter(e);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    @ViewChild("commentsTextContainer") commentsTextContainerComponent: DxHtmlEditorComponent;
    personnelMasterService: PersonnelMasterService;
    workCenterMRUValues: string[];
    
    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, personnelMasterService: PersonnelMasterService, tipSharedService: TipSharedService, router: Router) {
        super( 'personnelMaster', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService, router);
        this.domain = tmPersonnelMasterDomain;
        this.personnelMasterService = personnelMasterService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.convertDate(this.domain.currentRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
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
                    this.angularDataService.addMRUEntry('workCenterMRU', this.domain.currentRecord.workCenter);
                }
                this.saveData(this.domain.currentRecord);
            } else {
                this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_VALID_PERSONNEL_ID');
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.convertDate(this.domain.currentRecord);
        }
        if (this.domain.newRecord && !this.domain.recordEdited) {
            this.domain.currentRecord = this.getNewRecord();
        }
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
        this.loginIdFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }
    
    loginIdFindFormGridClickOK(rowData: FindFormLoginIdDTO[]) {
        this.domain.currentRecord.loginid = rowData[0].loginId;
        this.loginIdValModified();
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    workCenterFindFormGridClickOK(workCenterRec?: GWorkCenter []) {
        if (workCenterRec && workCenterRec[0]) {
            this.domain.currentRecord.workCenter = workCenterRec[0].workCenter;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelTypeFindFormModal() {
        this.personnelTypeFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    personnelTypeFindFormGridClickOK(selectedRows: TmPersonnelType[]) {
        if (selectedRows && selectedRows[0]) {
            this.domain.currentRecord.personnelType = selectedRows[0].personnelType;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelClassFindFormModal() {
        this.personnelClassFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    personnelClassFindFormGridClickOK(selectedRows: TmPersonnelClass[]) {
        if (selectedRows && selectedRows[0]) {
            this.domain.currentRecord.personnelClass = selectedRows[0].personnelClass;
            this.domain.recordIsEdited();
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.recordIsEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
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
            this.infoDrillDownComponent
                .loadComponent()
                .then(element => {
                    element.showInfoDrilldown(caption, params);
                });
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && !this.domain.isTransitionInEditModeAllowed(transitionInfo.goingToState)) {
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
