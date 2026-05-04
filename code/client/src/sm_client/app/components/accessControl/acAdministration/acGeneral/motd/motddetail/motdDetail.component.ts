import * as lodash from 'lodash';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
import { ExtendedGMotd, ExtendedGMotdExt, MotdDomain } from '../motd.domain';
import { MotdDetailService } from './motdDetail.service';
import { MotdCommonController } from '../motdCommon.controller';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MotdPopUp } from '../motdPopUp/motdPopUp.component';
import { DxHtmlEditorComponent, DxHtmlEditorModule } from 'devextreme-angular';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'motd-detail',
    templateUrl: './motddetail.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        TipAttachmentBarComponent,
        TipDateFieldModule,
        MotdPopUp
    ],
})

export class MotdDetail extends MotdCommonController implements OnInit, OnDestroy, AfterViewInit{
    motdDetailService: MotdDetailService;
    modulesToCheckModSpecificMotd: string[];
    appliesToModuleProperties: {[key: string]: { propertyName: string; enabled: boolean; }; };
    gtDataSource: { assetTypeStockRoomList: any[]; selectedAssetTypeStockRoomRel: any[]; appliesToGt: boolean; };
    messageDialogBoxService: MessageDialogBoxService;
    record: ExtendedGMotd;
    recordIsReadOnly: boolean;
    motdPopUpLoaded: boolean;
    motdAttachmentSettings: TipAttachmentSettings;
    selectionView: SelectionViewType[];
    motdPopUpComponent = new LazyLoadedChildHelper<MotdPopUp>();
    
    @ViewChild(MotdPopUp) set motdPopUpInit(element: MotdPopUp) {
        this.motdPopUpComponent.componentSetter(element);
    }
    @ViewChild("motdDetailAttachments") motdDetailAttachments: TipAttachmentBarComponent;
    @ViewChild("motdMemoContainer") motdDetailHtmlEditorComponent: DxHtmlEditorComponent;
    
    constructor(motdDetailService: MotdDetailService, motdDomain: MotdDomain, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("motddetail", motdDomain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.motdDetailService = motdDetailService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "MOTD_RECORD_CHANGED", (event) => {
            this.changeRecordTo(this.domain.selectedRow);
        });
        
        this.subscribeToEventQueueService(this.domain, "CANCEL_MOTD_CHANGES", (event) => {
            this.changeRecordTo(this.domain.selectedRow);
        });
        
        this.subscribeToEventQueueService(this.domain, "DELETE_MOTD_RECORD", (event) => {
            this.changeRecordTo(this.domain.selectedRow);
        });
        
        this.subscribeToEventQueueService(this.domain, "SAVE_MOTD_CHANGES", (event) => {
            this.saveData();
        });
        this.record = {} as ExtendedGMotd;
        this.record.gMotdExt = {} as ExtendedGMotdExt;
        this.modulesToCheckModSpecificMotd = this.getModulesToCheckModSpecificMotd();
        this.appliesToModuleProperties = this.getAppliesToModuleProperties();
        this.populateAppliesToModuleEnabled();
        this.initDefaultGtDataSource();
        this.defaultUiFields();
        if ((!this.domain.currentMotdGridResults || this.domain.currentMotdGridResults.length === 0) && this.domain.originalGridData?.length > 0) {
            this.domain.currentMotdGridResults = this.domain.originalGridData.slice();
        }
        if (this.domain.currentRecordIndex == null && this.domain.currentMotdGridResults?.length > 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.selectedRow = this.domain.selectedRow || this.domain.currentMotdGridResults[0];
        }
        this.changeRecordTo(this.domain.selectedRow);
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initializeAttachmentBar();
        this.domain.motdDetailsAttachmentBarComponent = this.motdDetailAttachments;
    }

    initDefaultGtDataSource() {
        this.gtDataSource = {
            "assetTypeStockRoomList":        this.domain.assetTypeStockRoomList || [],
            "selectedAssetTypeStockRoomRel": [],
            "appliesToGt":                   false
        };
    }

    defaultUiFields() {
        this.selectionView = [
            {
                "id":                "assetTypeStockRoomComb",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "APPLIES_TO_STOCK_ROOM_ASSET_TYPE_COMBBINATIONS_COLON",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":        this.gtDataSource,
                "dropdownSelection": "assetTypeStockRoomList",
                "bindValue":         "selectedAssetTypeStockRoomRel",
                "allOpenEvent":      this.allOpenAssetTypeStockRoom.bind(this),
                "clearEvent":        this.clearAssetTypeStockRoom.bind(this),
                "appliesToModule":   "appliesToGt"
            }
    ];
    }

    allOpenAssetTypeStockRoom( id: string) {
        if (id == "assetTypeStockRoomComb") {
            this.gtDataSource.selectedAssetTypeStockRoomRel = this.gtDataSource.assetTypeStockRoomList;
            this.valueChanged();
        }
    }

    clearAssetTypeStockRoom(id: string) {
        if (id == "assetTypeStockRoomComb") {
            this.gtDataSource.selectedAssetTypeStockRoomRel = [];
            this.valueChanged();
        }
    }

    getModulesToCheckModSpecificMotd() {
        return [ "AM",
            "CH",
            "CA",
            "DM",
            "GT",
            "IP",
            "NC",
            "RI",
            "SN",
            "SFE",
            "SPC",
            "SR",
            "TM",
            "APQ",
            "RSK",
            "FME"
        ];
    }

    getAppliesToModuleProperties() {
        return {
            "AC": {
                "propertyName": "appliesToAc",
                "enabled":      true,
            },
            "AM": {
                "propertyName": "appliesToAm",
                "enabled":      true,
            },
            "CA": {
                "propertyName": "appliesToCa",
                "enabled":      true,
            },
            "CH": {
                "propertyName": "appliesToCh",
                "enabled":      true,
            },
            "DM": {
                "propertyName": "appliesToDm",
                "enabled":      true,
            },
            "GT": {
                "propertyName": "appliesToGt",
                "enabled":      true,
            },
            "IP": {
                "propertyName": "appliesToIp",
                "enabled":      true,
            },
            "NC": {
                "propertyName": "appliesToNc",
                "enabled":      true,
            },
            "RI": {
                "propertyName": "appliesToRi",
                "enabled":      true,
            },
            "SN": {
                "propertyName": "appliesToSn",
                "enabled":      true,
            },
            "SPC": {
                "propertyName": "appliesToSpc",
                "enabled":      true,
            },
            "SR": {
                "propertyName": "appliesToSr",
                "enabled":      true,
            },
            "TM": {
                "propertyName": "appliesToTm",
                "enabled":      true,
            },
            "SFE": {
                "propertyName": "appliesToSfe",
                "enabled":      true,
            },
            "APQ": {
                "propertyName": "gMotdExt.appliesToApq",
                "enabled":      true,
            },
            "RSK": {
                "propertyName": "gMotdExt.appliesToRsk",
                "enabled":      true,
            },
            "FME": {
                "propertyName": "gMotdExt.appliesToFme",
                "enabled":      true,
            },
            "CM": {
                "propertyName": "gMotdExt.appliesToCm",
                "enabled":      true,
            },
        };
    }

    populateAppliesToModuleEnabled() {
        let promises = [];
        this.modulesToCheckModSpecificMotd
            .forEach(module => {
                let promise = this.motdDetailService
                    .checkModSpecificMotdByModule(this.userData.loginId, this.userData.businessUnit, module, this.userData.securityGroups)
                    .then(({ message, modSpecificMotd }) => {
                        if (message) {
                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            // TODO: Fix hlog usage - $log.info("Error loading pwadmin for module: " + module);
                        } else {
                            this.appliesToModuleProperties[module].enabled = modSpecificMotd;
                        }
                    }).catch(ex => {
                        // TODO: Fix hlog usage - console.log("while loading pwadmin: " + module), $log.error(ex);
                    });
                promises.push(promise);
            });
        Promise.all(promises)
            .then(() => this.changeRecordTo(this.domain.selectedRow));
    }

    changeRecordTo(record: ExtendedGMotd) {
        setTimeout(() => {
            if (this.objectIsEmpty(record)) {
                record = {} as ExtendedGMotd;
                record.gMotdExt = {} as ExtendedGMotdExt;
            }
            record.expireDate = dateToFrmtDateYyyyMmDd(record.expireDate);
            this.record = lodash.cloneDeep(record);
            this.record.isScreenReadOnly = this.record.businessUnit != this.userData.businessUnit || this.domain.readOnly || this.isDisabled();
            this.loadMotdMemo(this.record.motdMtsn);
            this.recordIsReadOnly = (this.record.appliesToGt == "T" || this.record.appliesToGt == true) && !this.appliesToModuleProperties.GT.enabled;
            this.gtDataSource.appliesToGt = this.record.appliesToGt == "T" || this.record.appliesToGt == true;
            this.initializeAttachmentBar();
            this.prepareCheckUncheckBtn();
            this.getSelectedAssetTypeStockRoomDetails();
            this.cdr.markForCheck();
        }, 0);
    }

    prepareCheckUncheckBtn() {
        let isNoModuleSelected = true;
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                isNoModuleSelected = isNoModuleSelected && !lodash.get(this.record, property.propertyName, false);
            }
        });
        this.domain.hideCheckAllBtn = !isNoModuleSelected;
    }

    getSelectedAssetTypeStockRoomDetails() {
        this.gtDataSource.selectedAssetTypeStockRoomRel = [];
        let appliesToGtStockRooms = this.record.gMotdExt ? this.record.gMotdExt.appliesToGtStockRooms as string : null;
        if (this.domain.gtAccessList.length == 0 || isNullOrEmptyString(appliesToGtStockRooms)) {
            return;
        }
        let acGtsnList = appliesToGtStockRooms.split(',');
        acGtsnList.forEach(acGtsn => {
            let acGtsnTemp = acGtsn as unknown as number;
            let rowIndex = this.domain.gtAccessList.findIndex(item => item.acGtsn == acGtsnTemp);
            if (rowIndex > -1) {
                let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(this.domain.gtAccessList[rowIndex]);
                this.gtDataSource.selectedAssetTypeStockRoomRel.push(assetTypeStockRoomDesc);
            }
        });
    }

    appliesToValueChanged(module?: string) {
        if (module == 'GT') {
            this.gtDataSource.appliesToGt = this.record.appliesToGt == true;
            if (this.gtDataSource.appliesToGt == false) {
                this.clearAssetTypeStockRoom("assetTypeStockRoomComb");
            } else {
                this.allOpenAssetTypeStockRoom("assetTypeStockRoomComb");
            }
        }
        this.prepareCheckUncheckBtn();
        this.valueChanged();
    }

    valueChanged() {
        this.recordIsEdited();
    }

    motdTextUpdated() {
        this.record.commentsUpdated = true;
        this.valueChanged();
    }

    initializeAttachmentBar() {
        this.motdAttachmentSettings = {
            "isViewOnly":          this.record.isScreenReadOnly || this.recordIsReadOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.record.attachmentGrp,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.motdAttachmentSettings);
    }

    saveMotdAttachment(attachmentGrp: number) {
        this.record.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    saveData() {
        if (!this.validateGtStockRoomSelection()) {
            let message = this.getVariMessage("SELECT_ONE_OR_MORE_STOCK_ROOM_ASSET_TYPE_COMB");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let prevTitle = this.domain.selectedRow ? this.domain.selectedRow.motdTitle : null;
        let params = {
            "motd": {
                ...this.record,
                "readEveryLogin":  this.record.readEveryLogin == true ? 'T' : 'F',
                "expireDate":      this.record.expireDate,
                "appliesToAc":     this.record.appliesToAc == true ? 'T' : 'F',
                "appliesToCa":     this.record.appliesToCa == true ? 'T' : 'F',
                "appliesToGt":     this.record.appliesToGt == true ? 'T' : 'F',
                "appliesToIp":     this.record.appliesToIp == true ? 'T' : 'F',
                "appliesToNc":     this.record.appliesToNc == true ? 'T' : 'F',
                "appliesToRi":     this.record.appliesToRi == true ? 'T' : 'F',
                "appliesToSn":     this.record.appliesToSn == true ? 'T' : 'F',
                "appliesToSpc":    this.record.appliesToSpc == true ? 'T' : 'F',
                "appliesToSr":     this.record.appliesToSr == true ? 'T' : 'F',
                "appliesToAm":     this.record.appliesToAm == true ? 'T' : 'F',
                "appliesToCh":     this.record.appliesToCh == true ? 'T' : 'F',
                "appliesToTm":     this.record.appliesToTm == true ? 'T' : 'F',
                "appliesToDm":     this.record.appliesToDm == true ? 'T' : 'F',
                "appliesToDmv":    this.record.appliesToDmv == true ? 'T' : 'F',
                "appliesToSpr":    this.record.appliesToSpr == true ? 'T' : 'F',
                "appliesToSfe":    this.record.appliesToSfe == true ? 'T' : 'F',
                "dmvUnrestricted": this.record.dmvUnrestricted == true ? 'T' : 'F',
                "gMotdExt":        this.getParamForExtensionToSave(this.record, this.gtDataSource)
            }
        };
        delete params.motd.expireDateValue;
        params.motd.expireDate = dateToFrmtDate(params.motd.expireDate);
        this.motdDetailService.saveOrUpdateMotd(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.motd) {
                let motd: ExtendedGMotd = data.motd;
                motd.expireDate = frmtDateToDate(motd.expireDate);
                motd.readEveryLogin = motd.readEveryLogin == 'T' ? true : false;
                motd.appliesToAc = motd.appliesToAc == 'T' ? true : false;
                motd.appliesToCa = motd.appliesToCa == 'T' ? true : false;
                motd.appliesToGt = motd.appliesToGt == 'T' ? true : false;
                motd.appliesToIp = motd.appliesToIp == 'T' ? true : false;
                motd.appliesToNc = motd.appliesToNc == 'T' ? true : false;
                motd.appliesToRi = motd.appliesToRi == 'T' ? true : false;
                motd.appliesToSn = motd.appliesToSn == 'T' ? true : false;
                motd.appliesToSpc = motd.appliesToSpc == 'T' ? true : false;
                motd.appliesToSr = motd.appliesToSr == 'T' ? true : false;
                motd.appliesToAm = motd.appliesToAm == 'T' ? true : false;
                motd.appliesToCh = motd.appliesToCh == 'T' ? true : false;
                motd.appliesToTm = motd.appliesToTm == 'T' ? true : false;
                motd.appliesToDm = motd.appliesToDm == 'T' ? true : false;
                motd.appliesToSpr = motd.appliesToSpr == 'T' ? true : false;
                motd.appliesToSfe = motd.appliesToSfe == 'T' ? true : false;
                motd.dmvUnrestricted = motd.dmvUnrestricted == 'T' ? true : false;
                motd.appliesToDmv = motd.appliesToDmv == 'T' ? true : false;
                this.processResponseExtensionForUI(motd);
                let index = this.domain.originalGridData.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                }

                index = this.domain.currentMotdGridResults.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.currentMotdGridResults[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                    this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
                }

                this.domain.selectedRow = motd;
                this.updateDmWhereUsedList();
                this.updateDmWhereAfterTitleUpdate(prevTitle, motd.motdTitle)
                this.changeRecordTo(this.domain.selectedRow);
                this.clearDomainFlags();
            }
        });
    }

    validateGtStockRoomSelection() {
        let valid = true;
        let selectedAssetTypeStockRoomRel: any[] = lodash.get(this, "gtDataSource.selectedAssetTypeStockRoomRel", []);
        if (this.record.appliesToGt && selectedAssetTypeStockRoomRel.length == 0) {
            valid = false;
        }
        return valid;
    }

    checkGoingToStateToSaveModifiedData (transitionInfo) {
        let goingToState = transitionInfo.goingToState;
        if (goingToState == "/app/motd/motddetail") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    popMotd() {
        this.motdPopUpLoaded = true;
        let popupList = [];
        popupList.push(this.record);
        this.motdPopUpComponent.loadComponent()
        .then( component => {
            component.popMotdPopUp(popupList);
        });
    }

    loadMotdMemo(motdData) {
        if (motdData) {
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData,
                "businessUnit": this.userData.businessUnit
            };

            this.motdDetailService.getMemoText( motdTextParams )
                .subscribe( data => {
                    this.record.motdCommentText = data.text;
                    // Fix for Bug 2660812: Form blank on navigation/editing
                    this.cdr.detectChanges();
                } );
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        editorConfig.onContentReady = (e) => {
            let self = this;
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.motdTextUpdated();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.motdDetailHtmlEditorComponent, editorConfig);
    }

    checkAll() {
        let isAppliesToGtPreviouslyChecked = this.record.appliesToGt ? true : false;
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                lodash.set(this.record, property.propertyName, true);
            }
        });
        if (!isAppliesToGtPreviouslyChecked && this.record.appliesToGt) {
            this.appliesToValueChanged("GT");
        }
        this.domain.hideCheckAllBtn = true;
        this.valueChanged();
    }

    uncheckAll() {
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                lodash.set(this.record, property.propertyName, false);
            }
        });
        this.appliesToValueChanged("GT");
        this.domain.hideCheckAllBtn = false;
        this.valueChanged();
    }

    isDisabled() {
        let result = false;
        lodash.forEach (this.appliesToModuleProperties, (property) => {
            if (!property.enabled  && this.record && this.record[property.propertyName]) {
                result = true;
                return;
            }
        });
        return result;
    }

    checkBoxToggled(event: any, module?: string): void {
        if(event.event) {
            this.appliesToValueChanged(module);
        }
    }

    checkBoxValueChanged(event: any) {
        if(event.event) {
            this.recordIsEdited();
        }
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.motdDetailAttachments.settings();
        this.motdAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.domain.selectedRow.attachmentGrp,
            additionalDmWhereUsedData: lodash.cloneDeep(getAdditionalDmWhereUsedData(null,
                null, null, "Message of the Day", this.record.motdTitle)),
            whereUsedModule: "AC"
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.motdAttachmentSettings],
            this.motdDetailAttachments.attachmentService,
            this.motdDetailAttachments.lang()
        );
    }

    updateDmWhereAfterTitleUpdate(prevTitle?: string, currTitle?: string): void {
        if(this.record.motdSn > 0 && this.motdAttachmentSettings.prevAttachGrp ==
            this.motdAttachmentSettings.attachmentGrp && prevTitle != currTitle) {
               this.applyDmWhereUsedChanges(this.userData.businessUnit, "AC", currTitle, prevTitle, null);
        }
    }
}

export interface SelectionViewType {
        "id":                string,
        "elementType":       string,
        "displayLabelID":    string,
        "showLabel":         boolean,
        "isVisible":         boolean,
        "isReadOnly":        boolean,
        "dataSource":        { assetTypeStockRoomList: any[]; selectedAssetTypeStockRoomRel: any[]; appliesToGt: boolean; },
        "dropdownSelection": string,
        "bindValue":         string,
        "allOpenEvent":      Function,
        "clearEvent":        Function,
        "appliesToModule":   string
    }// Missing CommonModule export
