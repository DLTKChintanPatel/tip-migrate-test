import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmProcessService } from '../dmProcess.service';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { DmReleaseService } from './dmRelease.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { copyProperties, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { DmNotifications } from 'src/sm_client/app/common/dataservice/domain/dmNotifications.model';
import { DmNotificationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmNotificationsRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipAuditTrailComponent } from '../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { DmCustomersDTO } from 'src/sm_client/app/common/dataservice/dto/dmCustomersDTO.model';
import { DmSupplierDTO } from 'src/sm_client/app/common/dataservice/dto/dmSupplierDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'dm-release',
    templateUrl: './dmRelease.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent,
        TipAuditTrailComponent,
        ReassigneeFindFormComponent,
        DxTextBoxModule,
        TipAttributeDirectivesModule
    ]
})
export class DmRelease extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	saveDataDisable: boolean;
	todayDate: Date | string;
	processClick: boolean;
	currentDate: Date | string;
	notificationEdited: boolean;
	isStatusViewOnly: boolean;
	notificationSelectedIndex: number;
	selectedRelationIndex: number;
	notificationSelectedData: DmNotifications;    
	commentAttachSettings: TipAttachmentSettings;
	dmReleaseGridConfig: TipGridConfig<DmNotifications>;
	dmReleaseGridContainer: string;
	dmReleaseGridData: DmNotifications[];
	gridKey: DmNotifications;
	@ViewChild('dmReleaseGrid') dataGrid: GridComponent;
	@ViewChild("dmReleaseAttachment") dmReleaseAttachmentComponent: TipAttachmentBarComponent;
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    userData: any;
    releaseScreenReadOnly: boolean;
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
	
	constructor(private dmReleaseService: DmReleaseService, tipSharedService: TipSharedService, domain: DmProcessDomain, dmProcessService: DmProcessService, notificationService: NotificationService, protected router: Router) {
		super('dmRelease', domain, tipSharedService, dmProcessService, notificationService, router);    
        this.notificationService = notificationService;
    }

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.navigationService.getCurrentState().name;;
        this.saveDataDisable = false;
        this.disObsoleteBtn(false);
        this.todayDate = new Date();
        this.dmReleaseGridContainer = 'dmReleaseListGridContainer';
        this.dmReleaseGridData = [];
        this.domain.sName = this.stateName;
        this.processClick = false;
        this.currentDate = this.getCurrentDate();

        this.notificationEdited = false;

		this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.domain,'DM_PROCESS_SAVE', () => {
            this.process();
        });

       this.subscribeToEventQueueService(this.domain,'DM_SAVE_CHANGES', () => {
            this.saveData();
        });

       this.subscribeToEventQueueService(this.domain,'DM_CANCEL_CHANGES', () => {
            this.cancelChanges();
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.dmReleaseGridConfig = this.getDmReleaseGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
	}
	
	ngOnDestroy(): void {
		super.onDestroy();
	}
	
	ngAfterViewInit(): void {
		if (!isObjectNullOrEmpty(this.lang())) {
			this.dmReleaseGridConfig = this.getDmReleaseGridConfig();
		}
		this.loadData();
	}

    setScreenViewOnly(): void {
        this.isStatusViewOnly = true;
    }

    loadData(): void {
        this.isStatusViewOnly = false;
        if (!this.domain.dmData || !this.domain.dmData.dmRecord || !this.hasTypeEditAccess()) {
            this.isStatusViewOnly = true;
            return;
        }
        if (!this.userData.menuAccessMap.DMtsRelease659 || this.userData.menuAccessMap.DMtsRelease659.accessType != "E" || this.domain.screenViewOnly == true || this.domain.dmData.dmRecord.dmStatus === 'OBS') {
            this.isStatusViewOnly = true;
        }
        if (this.domain.dmData.dmRecord.dmStatus === 'OBS') {
            this.domain.setProcessEnabled(true);
        }

        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
        this.initAttachmentBars();
        this.activate();

        if (this.domain.dmData.dmRecord.dmsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
						this.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
							.then(() => {
								this.doFocus();
							})
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly();
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                            this.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
								.then(() => {
									this.doFocus();
								})
                        }
                    } else {
                        this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                        this.domain.viewOnlyMethod = this.setScreenViewOnly.bind(this);
                    }
                }
            });
        }
    }

    activate(): void {
        super.activate();
        this.loadDmReleaseGridWithData();
        this.setDocumentAsPerDmSetUp();
        this.loadCommentData(this.domain.dmData.dmRecord);
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
    }

    readOnlyDmDocument() {
        return this.isStatusViewOnly || this.isDifferentBusinessUnit();
    }

    initAttachmentBars(): void {
        this.commentAttachSettings = {
            "isViewOnly":          this.readOnlyDmDocument() || this.domain.selectedListRow.dmStatus === 'VD',
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
        this.domain.allAttachmentBarComponents = [ this.dmReleaseAttachmentComponent ];
    }

    loadCommentData(dmType: DmDocument): void {
        if (this.domain.dmData.dmRecord) {
            this.commentAttachSettings.attachmentGrp = this.domain.dmData.dmRecord.attachGrpRel ? this.domain.dmData.dmRecord.attachGrpRel : dmType.attachGrpRel;
            if (dmType && dmType.relMtsn > 0) {
                let memoRequestDto: MemoRequestDTO = {
                    "moduleType":   "DM",
                    "rStatus":      "A",
                    "mtsn":         dmType.relMtsn,
                    "businessUnit": dmType.businessUnit
                };
                if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                    this.dmReleaseService.getMemoText(memoRequestDto)
                        .subscribe(data => {
                            this.domain.dmData.dmRecord.relStringMtsn = lodash.cloneDeep(data.text);
                        });
                } else {
                    this.domain.dmData.dmRecord.relStringMtsn = "";
                }
            } else {
                if ( this.domain.dmData && this.domain.dmData.dmRecord) {
                    this.domain.dmData.dmRecord.relStringMtsn = "";
                }
            }
        }
    }

    setDocumentAsPerDmSetUp(): void {
        this.domain.dmData.dmRecord.dateModified = dateToFrmtDate(this.domain.dmData.dmRecord.dateModified);
        this.domain.dmData.dmRecord.docReviewDate = frmtDateToDate(this.domain.dmData.dmRecord.docReviewDate);
        if (this.domain.dmData.dmType) {
            if (this.domain.dmData.dmType.forcePriorRevSuperseded === "T") {
                this.domain.dmData.dmRecord.revSupersedesPreRev = 'T';
            }
        }
    }

    verifyNoUpdate(): void {
        this.domain.dmData.dmRecord.dateVerified = dateToFrmtDate(this.todayDate);
        if (this.domain.dmData.dmRecord.isVerified === 'T') {
            this.domain.dmData.dmRecord.verifiedBy = this.userData.loginId;
        } else if (this.domain.dmData.dmRecord.isVerified === 'F') {
            this.domain.dmData.dmRecord.isVerified = null;
            this.domain.dmData.dmRecord.dateVerified = null;
        }
        this.dataUpdated();
    }

    commentChanged(): void {
        this.domain.dmData.dmRecord.relMtsnEdited = true;
        this.dataUpdated();
    }

    getCurrentDate(): string {
        let currentDate: string | Date = new Date();
        currentDate = dateToFrmtDateYyyyMmDd(currentDate);
        return currentDate;
    }

    openTaskPlanning(): void {
        this.saveData();
        this.navigate(['/app/documentmanagement/dmprocess/dmtaskplan']);
    }

    process(): void {
        let params: DmDocumentRequestDTO = {
            'dmsn':         this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus':     this.domain.dmData.dmRecord.dmStatus
        };
        this.dmReleaseService.documentProcessToNextStatus(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.navigate(['error'], { queryParams: { "data": data.message }  });
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.dmRecord = data.dmDocument;
                    let index: number = this.domain.dmResults.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        this.domain.dmResults[index] = lodash.merge(this.domain.dmResults[index], this.domain.dmData.dmRecord);
                    }
                    let currentGridResult: DmDocument[] = this.domain.getCurrentGridResults();
                    index = currentGridResult.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        currentGridResult[index] = lodash.merge(currentGridResult[index], this.domain.dmData.dmRecord);
                        this.domain.currentDmRecordIndex = index;
                        this.domain.selectedListRow = currentGridResult[index];
                    }
                    if (this.domain.dmData.dmRecord.dmStatus === 'WA') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmapprovals']);
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'WR') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'REL') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    }
                }
            });
    }

    getDmReleaseGridConfig(): TipGridConfig<DmNotifications> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.dmReleaseGridContainer);  //Load default config from Grid Component
        let isEditable: boolean = ((this.domain.selectedListRow && this.domain.selectedListRow.dmStatus === 'VD') ? false : true);
        gridConfig.columns = this.dmReleaseService.getSerialAssignGridColumns(this.lang(), this.readOnlyDmDocument());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
			pageSize: 10,
		}
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.readOnlyDmDocument() && isEditable,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if (this.dmReleaseGridData.length > 0) {
                if (!this.notificationSelectedIndex) {
                    this.selectedRelationIndex = 0;
                    e.component.selectRowsByIndexes( [0] );
                } else {
                    e.component.selectRows([this.notificationSelectedData], false);
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.notificationEdited && this.notificationSelectedData.dmNotificationsPk != e.data.dmNotificationsPk) {
                e.cancel = true;
                e.component.selectRowsByIndexes([this.notificationSelectedIndex]);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (this.notificationEdited) {
                // e.cancel = true;
                e.component.selectRowsByIndexes([this.notificationSelectedIndex]);
            } else {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (!this.notificationEdited) {
                if(e.selectedRowsData?.length > 0) {
                    this.notificationSelectedData = e.selectedRowsData[0];
                    this.notificationSelectedIndex = this.dmReleaseGridData.indexOf(this.notificationSelectedData);
                }
            } else {
                e.component.selectRows([this.notificationSelectedData], false);
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.parentType == 'dataRow' && e.dataField == "approvalGroup") {
                e.editorOptions.onValueChanged =  (args) => {
                    e.row.data.approvalGroup = args.value;
                    this.notificationEdited = true;
                };
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e?.rowType == "data") {
                if(!this.isFromCurrentRelease(e.data?.docRev)) {
                    if(e.cellElement) {
                        e.cellElement.className = 'readonly'
                    }
                }
            }
        };
        return gridConfig;
    }

	onCellValueChanged(options, event) {
		options.setValue(event.value);
		this.notificationEdited = true;
	}

    loadDmReleaseGridWithData(): void {
        this.dmReleaseGridConfig = this.getDmReleaseGridConfig();
        if (this.domain.dmData && this.domain.dmData.dmNotoficationsList) {
            this.dmReleaseGridData = this.domain.dmData.dmNotoficationsList;
        } else {
            this.dmReleaseGridData = [];
        }
    }

    openDmCategoryFormView(data: DmNotifications): void {
        if (this.domain.selectedListRow.dmStatus != 'VD') {
            let index: number = this.dmReleaseGridData.indexOf(data);
            this.gridKey = this.dmReleaseGridData[index];
			this.domain.reassignFindFormSettings = {
				fromModule: "DM_RELEASE",
                context: this
			}
			this.domain.reassignFindForm.loadComponent()
				.then(element => {
					element.showPersonApprovalFindForm(false);
				})
        }
    }

    approvalGroupClickOk(newResp: string) {
        if (newResp) {
            this.notificationEdited = true;
            this.gridKey.approvalGroup = newResp;
        }
    }

    drilldownAssignedTo(fieldValue: string): void {
		if (this.domain.dmData && this.domain.dmData.dmRecord && fieldValue) {
			this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: fieldValue,
				businessUnit: this.userData.businessUnit
			});
		}
    }

    dataUpdated(): void {
        this.domain.saveDataDisable = false;
        //Lock the record
        super.lockDmRecord(this.domain.dmData.dmRecord.dmsn);
    }

    saveData(): void {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params: DmDocumentManagementRequestDTO = {};
		copyProperties(this.domain.dmData.dmRecord, params);
        params.keywordsUpdated = false;
        if (this.domain.dmData && this.domain.dmData.attachedDocuments && this.domain.dmData.attachedDocuments.length > 0) {
            params.filename = this.domain.dmData.attachedDocuments[0].filename;
        }
        params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
        this.dmReleaseService.saveOrUpdateDmDocument(params).subscribe(data => {
            if (data.message && data.message != "AUTO_PROCESS") {
                this.warningMessage = this.getVariMessage(data.message);
				this.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
					.then(() => {
						this.doFocus();
					})
            } else if (data.dmDocument) {
                this.updateDmWhereUsedList();
                if (!this.domain.dmData.dmRecord.dmsn) {
                    this.domain.dmResults.push(data.dmDocument);
                    this.domain.getCurrentGridResults().push(data.dmDocument);
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    this.domain.selectedListRow = data.dmDocument;
                }
                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord,
                    data.dmDocument);
                //Original copy for use
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn && !this.domain.lockedByOther) {
                    this.unlockDocument();
                }
                this.domain.makeDmCopy();
                if (this.notificationEdited) {
                    this.saveDmNotifications();
                }
            }
        });
    }

    cancelChanges(): void {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.dmData.dmRecord.dmsn == this.domain.copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable = true;
            this.domain.resetDmData();
            this.dmReleaseGridData = lodash.cloneDeep(this.domain.copyDmData.dmNotoficationsList);

            if (this.dmReleaseGridData && this.dmReleaseGridData.length > 0) {
                this.notificationSelectedIndex = 0;
                this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData], false);
            } else {
                this.notificationSelectedIndex = null;
                this.notificationSelectedData = null;
            }
            this.notificationEdited = false;
            this.loadCommentData(this.domain.dmData ? this.domain.dmData.dmRecord : null);
        } else {
            this.domain.saveDataDisable = true;
        }
    }

    addNotification(): void {
        let params: DmNotifications = {
                "dmNotificationsPk": 0,
                "dmsn":              this.domain.dmData.dmRecord.dmsn,
                "approvalGroup":     null,
                "businessUnit":      this.userData.businessUnit,
                "revision":          1,
                "lastEscLoginid":    '',
                "docRev":            this.domain.dmData.dmRecord.docRev,
                "Status":            '',
                "isVerified":        'F',
                "docReviewDate":     null
            };
        this.dmReleaseGridData.push(params);
        this.notificationSelectedIndex = this.dmReleaseGridData.length - 1;
        this.notificationSelectedData = params;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.notificationSelectedData], false);
        this.notificationEdited = true;
    }

    saveDmNotifications(): void {
        let notificationList: DmNotifications[] = [];
        notificationList.push(this.notificationSelectedData);
        let params: DmNotificationsRequestDTO = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
        };
        this.dmReleaseService.saveOrUpdateDmNotifications(params).subscribe(data => {
            if (data.message) {
				this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.notificationSelectedData = data.dmNotificationst;
                this.dmReleaseGridData[this.notificationSelectedIndex] = this.notificationSelectedData;
                this.domain.dmData.dmNotoficationsList = this.dmReleaseGridData;
                //create domain backup
                this.domain.copyDmData.dmNotoficationsList = lodash.cloneDeep(this.dmReleaseGridData);
                this.notificationEdited = false;
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData], false);
            }
        });
    }

    deleteNotification(): void{
        let notificationList: DmNotifications[] = [];
        notificationList.push(this.notificationSelectedData);
        let params: DmNotificationsRequestDTO = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
            "isDelete":            true
        };
        this.dmReleaseService.saveOrUpdateDmNotifications(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
				this.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmReleaseGridData.splice(this.notificationSelectedIndex, 1);
                if (this.dmReleaseGridData.length > 0) {
                    if (this.notificationSelectedIndex == 0) {
                        this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                    } else {
                        this.notificationSelectedIndex--;
                        this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.notificationSelectedData], false);
                } else {
                    this.notificationSelectedData = null;
                }
                this.domain.dmData.dmNotoficationsList = this.dmReleaseGridData;
                //create domain backup
                this.domain.copyDmData.dmNotoficationsList = lodash.cloneDeep(this.dmReleaseGridData);
            }
        });
    }

    cancelNotification(): void {
        this.notificationEdited = false;
        this.notificationSelectedIndex = this.dmReleaseGridData.findIndex(item => item.dmNotificationsPk === this.notificationSelectedData.dmNotificationsPk);
        if (this.notificationSelectedData.dmNotificationsPk == 0) {
            this.dmReleaseGridData.splice(this.notificationSelectedIndex, 1);
            if (this.dmReleaseGridData.length > 0) {
                this.notificationSelectedIndex = this.dmReleaseGridData.length - 1;
                this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData], false);
            }
        } else {
            this.dmReleaseGridData = lodash.cloneDeep(this.domain.copyDmData.dmNotoficationsList);
            this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.notificationSelectedData], false);
        }
    }

    allowTaskPlanning(): boolean {
        return (this.domain && this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.detailTaskPlanReq === 'T');
    }

    saveCommentAttachments (attachmentGrp: number): void {
        this.domain.dmData.dmRecord.attachGrpRel = attachmentGrp;
        this.domain.saveDataDisable = false;
    }

	showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("DM", this.domain.dmData.dmRecord.dmsn, this.domain.dmData.dmRecord.businessUnit)
            })
    }

    openCustomerFindForm(index: number): void {
        this.gridKey = this.dmReleaseGridData[index];
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(res: CustomerFindFormEvent) {

        console.log("Here is the customer click ok==>", res);
        if(res && res.length > 0){
            this.notificationEdited = true;
            this.gridKey.customer = res[0].customer;
            this.gridKey.customerName = res[0].customerName;
        }
        
        // this.gridData[this.selectedRelationIndex].customerNumber = res[0].customer;
        // this.gridData[this.selectedRelationIndex].customerName = res[0].customerName;
        // this.gridData[this.selectedRelationIndex].siteId = res[0].siteId;
        // this.gridData[this.selectedRelationIndex].institution = res[0].institution;
        // this.gridData[this.selectedRelationIndex].state = res[0].state;
        // this.gridData[this.selectedRelationIndex].address1 = res[0].address1;
        // this.gridData[this.selectedRelationIndex].address2 = res[0].address2;
        // this.gridData[this.selectedRelationIndex].address3 = res[0].address3;
        // this.gridData[this.selectedRelationIndex].address4 = res[0].address4;
        // this.gridData[this.selectedRelationIndex].dateModified = dateToFrmtDate(this.todayDate);
        // this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginID;
        // this.domain.relationDataEdited = true;
    }

    openSupplierFindForm(index: number): void {
        this.gridKey = this.dmReleaseGridData[index];
        this.supplierFindForm.loadComponent().then(element => element.showFindForm());
    }

    // approvalGroupClickOk(newResp: string) {
    //     if (newResp) {
    //         this.notificationEdited = true;
    //         this.gridKey.approvalGroup = newResp;
    //     }
    // }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {

       console.log("Here is the supplier click ok==>", selectedRow);
       if(selectedRow && selectedRow.length > 0){
        this.notificationEdited = true;
        this.gridKey.supplier = selectedRow[0].supplierNumber;
        this.gridKey.siteCode =  selectedRow[0].siteCode;
        this.gridKey.supplierName = selectedRow[0].vName;
       } 
    }

    showFindFormEllipsisCustomer(data: DmCustomersDTO): boolean {
        return !(this.isStatusViewOnly || data.businessUnit !== this.userData.businessUnit);
    }

    showFindFormEllipsisSupplier(data: DmSupplierDTO): boolean {
        return !(this.isStatusViewOnly || data.businessUnit !== this.userData.businessUnit);
    }

    updateDmWhereUsedList(): void {
        const settings = this.dmReleaseAttachmentComponent.settings();
        this.commentAttachSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.domain.dmData.dmRecord.attachGrpRel,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                null, "Release Comments", this.domain.dmData.dmRecord.dmsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachSettings],
            this.dmReleaseAttachmentComponent.attachmentService,
            this.dmReleaseAttachmentComponent.lang()
        );
    }

	cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage: string = this.getVariMessage(this.lang().WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response: string) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
										this.domain.saveDataDisable = true;
										this.notificationEdited = false;
										this.domain.resetDmData();
										this.navigate([this.goingToStateWithoutSaving]);
                                    });
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument(false);
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                break;
        }
        return doLogout;
    }

    isFromCurrentRelease(docRev: string): boolean {
        return this.domain?.dmData?.dmRecord?.docRev === docRev;
    }
}
