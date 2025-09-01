// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// TODO: Fix hlog import - import $log from "hlog";
import { GtProcessIdentService } from './gtProcessIdent.service';
import {GtProcessDomain} from '../gtProcess.domain';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import {  MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtProcessCommonController } from '../gtProcessCommon.controller';
import { GtProcessService } from '../gtProcess.service';
import * as lodash from 'lodash';
import { TipQaUiElement, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { map } from 'rxjs/operators';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
	selector: 'gt-process-list',
	templateUrl: './gtProcessIdent.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipQaUiComponent,
        TipZoomMemoFormComponent
    ],  })
export class GtProcessIdent extends GtProcessCommonController implements OnInit, OnDestroy {
    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
    gtProcessIdentService: GtProcessIdentService;
    domain: GtProcessDomain;
    angularDataService: AngularDataService;
    vari: any[];
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    sro: boolean;
    commentAttachSettings: { isViewOnly: boolean; moduleType: string; canInsertAttachment: boolean; maxAttachmentSize: number; allowProprietary: boolean; canShowProprietary: boolean; businessUnit: string; attachmentGrp: number; viewingDoc: boolean; };
    criticalView: TipQaUiElement[] = [];
    commentsView: TipQaUiElement[] = [];
    zoomElement: TipQaUiElement;

    constructor(gtProcessIdentService: GtProcessIdentService, gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService, gtProcessService: GtProcessService, public notificationService: NotificationService, private router: Router) {
        super("gtProcessIdent", tipSharedService.angularDataService, tipSharedService.navigationService, tipSharedService, gtProcessService, gtProcessDomain, notificationService);

        this.gtProcessIdentService = gtProcessIdentService;

        this.domain = gtProcessDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        let self = this;
        self.initAttachmentBars();
        this.subscribeToEventQueueService(this.domain as any, 'CANCEL_DATA', function ( ) {
            self.domain.gtProcessIdent = lodash.cloneDeep(self.domain.gtProcessOrig);
            self.updateViews(self);
        });

        this.subscribeToEventQueueService(this.domain as any, 'SAVE_DATA', function ( ) {
            self.saveData();
        } );

        this.subscribeToEventQueueService(this.domain as any, 'GT_PROCESS_CHANGED', function () {
            this.router.navigate([this.navigationService.getRouteForState('app.gtprocess.gtprocessident')]), { queryParams: {},{"reload": "app.gtprocess.gtprocessident"} });
        } );

        this.sro = true;

        this.domain.gtProcessIdent = {};
        if (self.domain.gtSelectRow) {
            if (self.domain.gtCalRecord) {
                self.domain.gtProcessIdent = lodash.cloneDeep(self.domain.gtCalRecord);
            } else {
                self.domain.gtProcessIdent.toolNum = self.domain.gtSelectRow.toolNum;
                self.domain.gtProcessIdent.businessUnit = self.domain.gtSelectRow.businessUnit;
                self.domain.gtProcessIdent.calDueDate = self.domain.gtSelectRow.calDueDate;
            }
            self.domain.gtProcessIdent.priority = self.domain.gtSelectRow.priority;
            self.domain.gtProcessIdent.toolCriticalityCode = self.domain.gtSelectRow.toolCriticalityCode;
            self.domain.gtProcessIdent.gtStatusCode = self.domain.gtSelectRow.gtStatusCode;
            self.domain.gtProcessIdent.owningDepartment = self.domain.gtSelectRow.owningDepartment;
            self.domain.gtProcessIdent.modelNum = self.domain.gtSelectRow.modelNum;
            self.domain.gtProcessIdent.toolFamily = self.domain.gtSelectRow.toolFamily;
            self.domain.gtProcessIdent.custodian = self.domain.gtSelectRow.custodian;
            self.domain.gtProcessIdent.calStatus = self.domain.gtSelectRow.calStatus;
            self.domain.gtProcessIdent.commRefNum = self.domain.gtSelectRow.commRefNum;
            self.domain.gtProcessIdent.locationCode = self.domain.gtSelectRow.locationCode;
            self.domain.gtProcessIdent.category = self.domain.gtSelectRow.category;
            self.domain.gtProcessIdent.location = self.domain.gtSelectRow.location;
            self.domain.gtProcessIdent.toolNumDesc = self.domain.gtSelectRow.toolNumDesc;
            if (self.domain.gtProcessIdent.gtsn
                && (self.domain.gtSelectRow.inspStatus != 'C'
                || (self.domain.currentProcessChoice == 'P' && self.domain.gtSelectRow.inspStatus == 'C' && self.domain.gtData.gtPwadmin?.allowEditClosedPm == 'T')
                || (self.domain.currentProcessChoice == 'C' && self.domain.gtSelectRow.inspStatus == 'C' && self.domain.gtData.gtPwadmin?.editClosedCal == 'T'))) {
                this.sro = false;
            }
        }

    }

    ngAfterViewInit(): void {
        this.defaultUiFields();
        this.updateViews(this);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachSettings );
    }
    
    defaultUiFields() {
        this.criticalView = [
            {
                "id":                      "gtsn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "gtsn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"

            },
            {
                "id":                      "toolNum",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "toolNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_NUMBER"

            },
            {
                "id":                      "toolNumDesc",
                "elementType":             "input",
                "displayLabelID":          "DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "toolNumDesc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"

            },
            {
                "id":                      "category",
                "elementType":             "input",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "category",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATEGORY_CODE"

            },
            {
                "id":                      "location",
                "elementType":             "input",
                "displayLabelID":          "STOCK_ROOM_LOCATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "location",
                //"ngChangeEvent":       this.dataModified.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "locationCode",
                "elementType":             "input",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "locationCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "calDueDate",
                "elementType":             "date",
                "displayLabelID":          "CALIBRATION_DUE_DATE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "calDueDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "input",
                "displayLabelID":          "PROCEDURE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "commRefNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROCEDURE_CODE"
            },
            {
                "id":                      "custodian",
                "elementType":             "input",
                "displayLabelID":          "CUSTODIAN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "custodian",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTODIAN"

            },
            {
                "id":                      "toolFamily",
                "elementType":             "input",
                "displayLabelID":          "TOOL_FAMILY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "toolFamily",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOOL_FAMILY"
            },
            {
                "id":                      "modelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "modelNum",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "input",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "owningDepartment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "temperature",
                "elementType":             "number",
                "displayLabelID":          "TEMPERATURE",
                "isVisible":               true,
                "isReadOnly":              this.sro || this.domain.viewOnlyUser,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "temperature",
                "ngChangeEvent":       this.updateIdenti.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TEMPERATURE"
            },
            {
                "id":                      "humidity",
                "elementType":             "number",
                "displayLabelID":          "HUMIDITY",
                "isVisible":               true,
                "isReadOnly":              this.sro || this.domain.viewOnlyUser,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "ngChangeEvent":       this.updateIdenti.bind(this),
                "bindValue":               "humidity",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HUMIDITY"
            },
            {
                "id":                      "gtStatusCode",
                "elementType":             "input",
                "displayLabelID":          "TOOL_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "gtStatusCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_STATUS"
            },
            {
                "id":                      "toolCriticalityCode",
                "elementType":             "input",
                "displayLabelID":          "TOOL_CRITICALITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "toolCriticalityCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CRITICALITY_CODE"
            },
            {
                "id":                      "priority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "priority",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            }
    ];

        this.commentsView = [
            {
                "id":                      "commentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSource":          this.domain.gtProcessIdent,
                "bindValue":               "commentText",
                "attachmentSettings":  this.commentAttachSettings,
                //"attachmentSaveEvent": this.saveCommentAttachments.bind(this),
                // "ngChangeEvent":       this.updateCommentText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    loadCommentData() {
        if ( this.domain.gtProcessIdent && this.domain.gtSelectRow && this.domain.gtSelectRow.gtMasterMtsn > 0 && this.domain.gtSelectRow.gtMasterMtsn != this.domain.gtProcessIdent.gtMasterMtsnLoaded ) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         this.domain.gtSelectRow.gtMasterMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.tipSharedService.angularDataService.getMemo(memoRequestDto)
                .pipe(map(result => result.body))
                .subscribe(data => {
                        this.domain.gtProcessIdent.commentText = data.text;
                        this.domain.gtProcessIdent.gtMasterMtsnLoaded = lodash.cloneDeep(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtProcessIdent.commentText = "";
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(self) {
        self.domain.gtProcessIdent.calDueDate = frmtDateToDate(self.domain.gtProcessIdent.calDueDate);
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtProcessDataToDb();
        }
    }

    updateIdenti() {
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtProcessIdent.gtsn && this.domain.lockedSn != this.domain.gtProcessIdent.gtsn) {
            super.lockRecord(this.domain.gtProcessIdent.gtsn);
        }
    }

    validateRequiredFields() {
        return true;
    }

    updateViews(self) {
        // TODO: Fix hlog usage - $log.info('updateViews');
        self.dataLoading = true;
        this.domain.recordEdited = false;
        self.formatDate(self);
        self.loadCommentData();
        self.domain.gtProcessOrig = lodash.cloneDeep(self.domain.gtProcessIdent);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(self.criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(self.commentsView);
        let combinedArrayOfAllSection = [ self.criticalView, self.commentsView ];
        self.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        self.commentAttachSettings.attachmentGrp = self.domain.gtProcessIdent.attachmentGrp;
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        this.domain.allAttachmentBar = this.getAllAttachmentBar();
        $("#commentText").attr('contenteditable', 'false');
        setTimeout(function () {
            self.dataLoading = false;
            $("#commentText").attr('contenteditable', 'false');
        }, 250);

        if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
            if (!this.sro) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtProcessIdent.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtProcessIdent);
                        }
                    }
                });
            }
        }
    }
    
    getAllAttachmentBar(): TipAttachmentBarComponent[] {
        let attachmentBarArray : TipAttachmentBarComponent[] = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        return attachmentBarArray;
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentsView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // let goingToState = transitionInfo.goingToState;
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                // this.saveData();
                if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
                    this.domain.wasRecordLockbyOther = this.domain.lockedByOther;
                    super.unlockRecord(this.domain.gtProcessIdent.gtsn);
                }
                //this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("GT" + this.domain.gtProcessIdent.gtsn + this.userData.businessUnit, this);
                if (!transitionInfo.goingToState.includes("app.gtprocess")) {
                    this.clearStatusList();
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                if (this.domain.gtProcessIdent && this.domain.gtProcessIdent.gtsn > 0) {
                    super.unlockRecord(this.domain.gtProcessIdent.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtProcessIdent.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.criticalView, this.commentsView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }
}
