import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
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
import { copyProperties, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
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
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { UserData } from 'src/sm_client/app/common/user/user';
import { TipDateFieldComponent } from '../../../tipBasicComponents/tip-date-field/tip-date-field.component';

@Component({
    selector: 'dm-release',
    templateUrl: './dmRelease.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldComponent,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent,
        TipAuditTrailComponent,
        ReassigneeFindFormComponent,
        DxTextBoxModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmRelease extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	todayDate = signal<Date | string>(new Date());
	processClick = signal<boolean>(false);
	currentDate: Date | string = dateToFrmtDateYyyyMmDd(new Date());
	notificationEdited = signal<boolean>(false);
	isStatusViewOnly = signal<boolean>(false);
	notificationSelectedIndex = signal<number>(null);
	selectedRelationIndex = signal<number>(null);
	notificationSelectedData = signal<DmNotifications>(null);
	commentAttachSettings = signal<TipAttachmentSettings>(null);
	dmReleaseGridConfig = signal<TipGridConfig<DmNotifications>>(null);
	dmReleaseGridContainer: string;
	dmReleaseGridData = signal<DmNotifications[]>([]);
	gridKey = signal<DmNotifications>(null);
	dataGrid = viewChild.required<GridComponent>('dmReleaseGrid');
	dmReleaseAttachmentComponent = viewChild.required<TipAttachmentBarComponent>("dmReleaseAttachment");
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    userData: UserData;
    releaseScreenReadOnly = signal<boolean>(false);
    auditTrailComponentRef = viewChild<TipAuditTrailComponent>(TipAuditTrailComponent);
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormRef = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormRef = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);

	constructor(private dmReleaseService: DmReleaseService, tipSharedService: TipSharedService, domain: DmProcessDomain, dmProcessService: DmProcessService, notificationService: NotificationService, router: Router) {
		super('dmRelease', domain, tipSharedService, dmProcessService, notificationService, router);
        this.notificationService = notificationService;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const auditTrail = this.auditTrailComponentRef();
        if (auditTrail) {
            this.auditTrailComponent.componentSetter(auditTrail);
        }

        const customerForm = this.customerFindFormRef();
        if (customerForm) {
            this.customerFindForm.componentSetter(customerForm);
        }

        const supplierForm = this.supplierFindFormRef();
        if (supplierForm) {
            this.supplierFindForm.componentSetter(supplierForm);
        }
    }

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.navigationService.getCurrentState().name;
        this.disObsoleteBtn(false);
        this.todayDate.set(new Date());
        this.dmReleaseGridContainer = 'dmReleaseListGridContainer';
        this.dmReleaseGridData.set([]);
        this.domain.sName = this.stateName;
        this.processClick.set(false);

        this.notificationEdited.set(false);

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
            this.dmReleaseGridConfig.set(this.getDmReleaseGridConfig());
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
			this.dmReleaseGridConfig.set(this.getDmReleaseGridConfig());
		}
		this.loadData();
		this.auditTrailComponent.loadComponent();
	}

    setScreenViewOnly(): void {
        this.isStatusViewOnly.set(true);
    }

    loadData(): void {
        this.isStatusViewOnly.set(false);
        const dmData = this.domain.dmData();
        if (!this.domain.dmData || !dmData.dmRecord || !this.hasTypeEditAccess()) {
            this.isStatusViewOnly.set(true);
            return;
        }
        if (!this.userData.menuAccessMap.DMtsRelease659 || this.userData.menuAccessMap.DMtsRelease659.accessType != "E" || this.domain.screenViewOnly() == true || dmData.dmRecord.dmStatus === 'OBS') {
            this.isStatusViewOnly.set(true);
        }
        if (dmData.dmRecord.dmStatus === 'OBS') {
            this.domain.setProcessEnabled(true);
        }

        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(dmData);
        }
        this.initAttachmentBars();
        this.activate();

        if (dmData.dmRecord.dmsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(dmData.dmRecord.dmsn).then( data => {
                if (!objectIsEmpty(data)) {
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
                        this.subscribeRecordLockUpdate(dmData.dmRecord);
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
        const dmData = this.domain.dmData();
        this.loadCommentData(dmData.dmRecord);
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(dmData);
        }
    }

    readOnlyDmDocument() {
        return this.isStatusViewOnly() || this.isDifferentBusinessUnit();
    }

    initAttachmentBars(): void {
        this.commentAttachSettings.set({
            "isViewOnly":          this.readOnlyDmDocument() || this.domain.selectedListRow().dmStatus === 'VD',
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        super.setupAttachBars(this.commentAttachSettings());
        this.domain.allAttachmentBarComponents = [ this.dmReleaseAttachmentComponent() ];
    }

    loadCommentData(dmType: DmDocument): void {
        const dmData = this.domain.dmData();
        if (dmData.dmRecord) {
            this.commentAttachSettings.update(s => { s.attachmentGrp = dmData.dmRecord.attachGrpRel ? dmData.dmRecord.attachGrpRel : dmType.attachGrpRel; return s; });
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
                            this.domain.dmData.update(dmData => {
                                dmData.dmRecord.relStringMtsn = lodash.cloneDeep(data.text);
                                return dmData;
                            });
                        });
                } else {
                    this.domain.dmData.update(dmData => {
                        dmData.dmRecord.relStringMtsn = "";
                        return dmData;
                    });
                }
            } else {
                if ( this.domain.dmData && dmData.dmRecord) {
                    this.domain.dmData.update(dmData => {
                        dmData.dmRecord.relStringMtsn = "";
                        return dmData;
                    });
                }
            }
        }
    }

    setDocumentAsPerDmSetUp(): void {
        this.domain.dmData.update(dmData => {
            dmData.dmRecord.dateModified = dateToFrmtDate(dmData.dmRecord.dateModified);
            dmData.dmRecord.docReviewDate = frmtDateToDate(dmData.dmRecord.docReviewDate);
            if (dmData.dmType) {
                if (dmData.dmType.forcePriorRevSuperseded === "T") {
                    dmData.dmRecord.revSupersedesPreRev = 'T';
                }
            }
            return dmData;
        });
    }

    verifyNoUpdate(): void {
        this.domain.dmData.update(dmData => {
            dmData.dmRecord.dateVerified = dateToFrmtDate(this.todayDate());
            if (dmData.dmRecord.isVerified === 'T') {
                dmData.dmRecord.verifiedBy = this.userData.loginId;
            } else if (dmData.dmRecord.isVerified === 'F') {
                dmData.dmRecord.isVerifiedBy = null;
                dmData.dmRecord.dateVerified = null;
            }
            return dmData;
        });
        this.dataUpdated();
    }

    commentChanged(): void {
        this.domain.dmData.update(dmData => {
            dmData.dmRecord.relMtsnEdited = true;
            return dmData;
        });
        this.dataUpdated();
    }

    openTaskPlanning(): void {
        this.saveData();
        this.navigate(['/app/documentmanagement/dmprocess/dmtaskplan'], { recordIsViewOnly: this.domain.screenViewOnly() });
    }

    process(): void {
        const dmData = this.domain.dmData();
        let params: DmDocumentRequestDTO = {
            'dmsn':         dmData.dmRecord.dmsn,
            'businessUnit': dmData.dmRecord.businessUnit,
            'dmStatus':     dmData.dmRecord.dmStatus
        };
        this.dmReleaseService.documentProcessToNextStatus(params)
            .subscribe( data => {
                if ( data.message ) {
                    this.navigate(['error'], { queryParams: { "data": data.message }  });
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.update(dmData => {
                        dmData.dmRecord = data.dmDocument;
                        return dmData;
                    });
                    const updatedDmData = this.domain.dmData();
                    let index: number = this.domain.dmResults().findIndex(obj => obj.dmsn === updatedDmData.dmRecord.dmsn);
                    if (index >= 0) {
                        this.domain.dmResults.update(arr => {
                            arr[index] = lodash.merge(arr[index], updatedDmData.dmRecord);
                            return arr;
                        });
                    }
                    let currentGridResult: DmDocument[] = this.domain.getCurrentGridResults();
                    index = currentGridResult.findIndex(obj => obj.dmsn === updatedDmData.dmRecord.dmsn);
                    if (index >= 0) {
                        currentGridResult[index] = lodash.merge(currentGridResult[index], updatedDmData.dmRecord);
                        this.domain.currentDmRecordIndex = index;
                        this.domain.selectedListRow.set(currentGridResult[index]);
                    }
                    if (updatedDmData.dmRecord.dmStatus === 'WA') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmapprovals']);
                    } else if (updatedDmData.dmRecord.dmStatus === 'WR') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    } else if (updatedDmData.dmRecord.dmStatus === 'REL') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    }
                }
            });
    }

    getDmReleaseGridConfig(): TipGridConfig<DmNotifications> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.dmReleaseGridContainer);  //Load default config from Grid Component
        let isEditable: boolean = ((this.domain.selectedListRow() && this.domain.selectedListRow().dmStatus === 'VD') ? false : true);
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
            if (this.dmReleaseGridData().length > 0) {
                if (!this.notificationSelectedIndex()) {
                    this.selectedRelationIndex.set(0);
                    e.component.selectRowsByIndexes( [0] );
                } else {
                    e.component.selectRows([this.notificationSelectedData()], false);
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.notificationEdited() && this.notificationSelectedData().dmNotificationsPk != e.data.dmNotificationsPk) {
                e.cancel = true;
                e.component.selectRowsByIndexes([this.notificationSelectedIndex()]);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (this.notificationEdited()) {
                // e.cancel = true;
                e.component.selectRowsByIndexes([this.notificationSelectedIndex()]);
            } else {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (!this.notificationEdited()) {
                if(e.selectedRowsData?.length > 0) {
                    this.notificationSelectedData.set(e.selectedRowsData[0]);
                    this.notificationSelectedIndex.set(this.dmReleaseGridData().indexOf(this.notificationSelectedData()));
                }
            } else {
                e.component.selectRows([this.notificationSelectedData()], false);
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.parentType == 'dataRow' && e.dataField == "approvalGroup") {
                e.editorOptions.onValueChanged =  (args) => {
                    e.row.data.approvalGroup = args.value;
                    this.notificationEdited.set(true);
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
		this.notificationEdited.set(true);
	}

    loadDmReleaseGridWithData(): void {
        this.dmReleaseGridConfig.set(this.getDmReleaseGridConfig());
        const dmData = this.domain.dmData();
        if (this.domain.dmData && dmData.dmNotoficationsList) {
            this.dmReleaseGridData.set(dmData.dmNotoficationsList);
        } else {
            this.dmReleaseGridData.set([]);
        }
    }

    openDmCategoryFormView(data: DmNotifications): void {
        if (this.domain.selectedListRow().dmStatus != 'VD') {
            let index: number = this.dmReleaseGridData().indexOf(data);
            this.gridKey.set(this.dmReleaseGridData()[index]);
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
            this.notificationEdited.set(true);
            this.gridKey.update(g => { g.approvalGroup = newResp; return g; });
            let dataGrid = this.dataGrid().getGridInstance();
            dataGrid.selectRows([this.notificationSelectedData()], false);
        }
    }

    drilldownAssignedTo(fieldValue: string): void {
		const dmData = this.domain.dmData();
		if (this.domain.dmData && dmData.dmRecord && fieldValue) {
			this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: fieldValue,
				businessUnit: this.userData.businessUnit
			});
		}
    }

    updateDmRecordField(field: string, value: any): void {
        this.domain.dmData.update(dmData => {
            dmData.dmRecord[field] = value;
            return dmData;
        });
        this.dataUpdated();
    }

    dataUpdated(): void {
        this.domain.saveDataDisable.set(false);
        //Lock the record
        super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
    }

    saveData(): void {
        const copyDmData = this.domain.copyDmData();
        if (this.domain.copyDmData && copyDmData.dmRecord && copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        const dmData = this.domain.dmData();
        let params: DmDocumentManagementRequestDTO = {};
		copyProperties(dmData.dmRecord, params);
        params.keywordsUpdated = false;
        if (this.domain.dmData && dmData.attachedDocuments && dmData.attachedDocuments.length > 0) {
            params.filename = dmData.attachedDocuments[0].filename;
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
                if (!this.domain.dmData().dmRecord.dmsn) {
                    this.domain.dmResults.update(arr => { arr.push(data.dmDocument); return arr; });
                    this.domain.getCurrentGridResults().push(data.dmDocument);
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    this.domain.selectedListRow.set(data.dmDocument);
                }
                this.domain.dmData.update(dmData => {
                    dmData.dmRecord = lodash.merge(dmData.dmRecord, data.dmDocument);
                    return dmData;
                });
                //Original copy for use
                this.domain.createNewDisable.set(false);
                this.domain.deleteDisable.set(false);
                this.domain.saveDataDisable.set(true);
                const currentDmData = this.domain.dmData();
                if (currentDmData.dmRecord && currentDmData.dmRecord.dmsn && !this.domain.lockedByOther) {
                    this.unlockDocument();
                }
                this.domain.makeDmCopy();
                if (this.notificationEdited()) {
                    this.saveDmNotifications();
                }
            }
        });
    }

    cancelChanges(): void {
        const copyDmData = this.domain.copyDmData();
        const dmData = this.domain.dmData();
        if (this.domain.copyDmData && copyDmData.dmRecord && dmData.dmRecord.dmsn == copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable.set(true);
            this.domain.resetDmData();
            this.dmReleaseGridData.set(lodash.cloneDeep(copyDmData.dmNotoficationsList));

            if (this.dmReleaseGridData() && this.dmReleaseGridData().length > 0) {
                this.notificationSelectedIndex.set(0);
                this.notificationSelectedData.set(this.dmReleaseGridData()[this.notificationSelectedIndex()]);
                let dataGrid = this.dataGrid().getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData()], false);
            } else {
                this.notificationSelectedIndex.set(null);
                this.notificationSelectedData.set(null);
            }
            this.notificationEdited.set(false);
            this.loadCommentData(this.domain.dmData ? this.domain.dmData().dmRecord : null);
        } else {
            this.domain.saveDataDisable.set(true);
        }
    }

    addNotification(): void {
        const dmData = this.domain.dmData();
        let params: DmNotifications = {
                "dmNotificationsPk": 0,
                "dmsn":              dmData.dmRecord.dmsn,
                "approvalGroup":     null,
                "businessUnit":      this.userData.businessUnit,
                "revision":          1,
                "lastEscLoginid":    '',
                "docRev":            dmData.dmRecord.docRev,
                "Status":            '',
                "isVerified":        'F',
                "docReviewDate":     null
            };
        this.dmReleaseGridData.update(data => { data.push(params); return data; });
        this.notificationSelectedIndex.set(this.dmReleaseGridData().length - 1);
        this.notificationSelectedData.set(params);
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRows([this.notificationSelectedData()], false);
        this.notificationEdited.set(true);
    }

    saveDmNotifications(): void {
        let notificationList: DmNotifications[] = [];
        notificationList.push(this.notificationSelectedData());
        let params: DmNotificationsRequestDTO = {
            "dmsn":                this.domain.dmData().dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
        };
        this.dmReleaseService.saveOrUpdateDmNotifications(params).subscribe(data => {
            if (data.message) {
				this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.notificationSelectedData.set(data.dmNotificationst);
                this.dmReleaseGridData.update(gridData => { gridData[this.notificationSelectedIndex()] = this.notificationSelectedData(); return gridData; });
                this.domain.dmData.update(dmData => {
                    dmData.dmNotoficationsList = this.dmReleaseGridData();
                    return dmData;
                });
                //create domain backup
                this.domain.copyDmData.update(copyDmData => {
                    copyDmData.dmNotoficationsList = lodash.cloneDeep(this.dmReleaseGridData());
                    return copyDmData;
                });
                this.notificationEdited.set(false);
                let dataGrid = this.dataGrid().getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData()], false);
            }
        });
    }

    deleteNotification(): void{
        let notificationList: DmNotifications[] = [];
        notificationList.push(this.notificationSelectedData());
        let params: DmNotificationsRequestDTO = {
            "dmsn":                this.domain.dmData().dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
            "isDelete":            true
        };
        this.dmReleaseService.saveOrUpdateDmNotifications(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
				this.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmReleaseGridData.update(gridData => { gridData.splice(this.notificationSelectedIndex(), 1); return gridData; });
                if (this.dmReleaseGridData().length > 0) {
                    if (this.notificationSelectedIndex() == 0) {
                        this.notificationSelectedData.set(this.dmReleaseGridData()[this.notificationSelectedIndex()]);
                    } else {
                        this.notificationSelectedIndex.update(i => i - 1);
                        this.notificationSelectedData.set(this.dmReleaseGridData()[this.notificationSelectedIndex()]);
                    }
                    let dataGrid = this.dataGrid().getGridInstance();
                    dataGrid.selectRows([this.notificationSelectedData()], false);
                } else {
                    this.notificationSelectedData.set(null);
                }
                this.domain.dmData.update(dmData => {
                    dmData.dmNotoficationsList = this.dmReleaseGridData();
                    return dmData;
                });
                //create domain backup
                this.domain.copyDmData.update(copyDmData => {
                    copyDmData.dmNotoficationsList = lodash.cloneDeep(this.dmReleaseGridData());
                    return copyDmData;
                });
            }
        });
    }

    cancelNotification(): void {
        this.notificationEdited.set(false);
        this.notificationSelectedIndex.set(this.dmReleaseGridData().findIndex(item => item.dmNotificationsPk === this.notificationSelectedData().dmNotificationsPk));
        if (this.notificationSelectedData().dmNotificationsPk == 0) {
            this.dmReleaseGridData.update(gridData => { gridData.splice(this.notificationSelectedIndex(), 1); return gridData; });
            if (this.dmReleaseGridData().length > 0) {
                this.notificationSelectedIndex.set(this.dmReleaseGridData().length - 1);
                this.notificationSelectedData.set(this.dmReleaseGridData()[this.notificationSelectedIndex()]);
                let dataGrid = this.dataGrid().getGridInstance();
                dataGrid.selectRows([this.notificationSelectedData()], false);
            }
        } else {
            this.dmReleaseGridData.set(lodash.cloneDeep(this.domain.copyDmData().dmNotoficationsList));
            this.notificationSelectedData.set(this.dmReleaseGridData()[this.notificationSelectedIndex()]);
            let dataGrid = this.dataGrid().getGridInstance();
            dataGrid.selectRows([this.notificationSelectedData()], false);
        }
    }

    allowTaskPlanning(): boolean {
        const dmData = this.domain.dmData();
        return (this.domain && this.domain.dmData && dmData.dmRecord && dmData.dmRecord.detailTaskPlanReq === 'T');
    }

    saveCommentAttachments (attachmentGrp: number): void {
        this.domain.dmData.update(dmData => {
            dmData.dmRecord.attachGrpRel = attachmentGrp;
            return dmData;
        });
        this.domain.saveDataDisable.set(false);
    }

	showAuditTrail(): void {
        const dmData = this.domain.dmData();
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("DM", dmData.dmRecord.dmsn, dmData.dmRecord.businessUnit)
            })
    }

    openCustomerFindForm(index: number): void {
        this.gridKey.set(this.dmReleaseGridData()[index]);
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(res: CustomerFindFormEvent) {
        if(res && res.length > 0){
            this.notificationEdited.set(true);
            this.gridKey.update(g => { g.customer = res[0].customer; g.customerName = res[0].customerName; return g; });
        }
    }

    openSupplierFindForm(index: number): void {
        this.gridKey.set(this.dmReleaseGridData()[index]);
        this.supplierFindForm.loadComponent().then(element => element.showFindForm());
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
       if(selectedRow && selectedRow.length > 0){
        this.notificationEdited.set(true);
        this.gridKey.update(g => { g.supplier = selectedRow[0].supplierNumber; g.siteCode = selectedRow[0].siteCode; g.supplierName = selectedRow[0].vName; return g; });
       }
    }

    showFindFormEllipsisCustomer(data: DmCustomersDTO): boolean {
        return !(this.isStatusViewOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    showFindFormEllipsisSupplier(data: DmSupplierDTO): boolean {
        return !(this.isStatusViewOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    updateDmWhereUsedList(): void {
        const settings = this.dmReleaseAttachmentComponent().settings();
        this.commentAttachSettings.set({
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.domain.dmData().dmRecord.attachGrpRel,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                null, "Release Comments", this.domain.dmData().dmRecord.dmsn)
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachSettings()],
            this.dmReleaseAttachmentComponent().attachmentService,
            this.dmReleaseAttachmentComponent().lang()
        );
    }

	cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    const dmData = this.domain.dmData();
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage: string = this.getVariMessage(this.lang().WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response: string) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
										this.domain.saveDataDisable.set(true);
										this.notificationEdited.set(false);
										this.domain.resetDmData();
										this.navigate([this.goingToStateWithoutSaving]);
                                    });
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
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
        return this.domain?.dmData()?.dmRecord?.docRev === docRev;
    }
}
