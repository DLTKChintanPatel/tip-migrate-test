// LINT_TAG DAF8553A1AAF09C56898A33A59CF555C95E9E8978870C23365F2B954B238259B
'use strict';
import $log from 'hlog';
import { PlanningApprovalTypeCommonController } from '../planningApprovalTypeCommon.controller';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Inject, Component, signal, computed, ChangeDetectionStrategy, viewChild } from '@angular/core';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { PlanningApprovalTypeFormViewService } from './planningApprovalTypeFormView.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PlanningApprovalTypeDomain } from '../planningApprovalType.domain';
import { GPlanningApprovalType } from 'src/sm_client/app/common/dataservice/domain/gPlanningApprovalType.model';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GPlanApprTypeApprGrp } from 'src/sm_client/app/common/dataservice/domain/gPlanApprTypeApprGrp.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import lodash from 'lodash'
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

interface DisabledState {
	dateModified: boolean; approvalType: boolean; approvalDesc: boolean; businessUnit: boolean; revisedBy: boolean; dateRevised: boolean; 
}

@Component({
    selector: "planning-approval-type",
    templateUrl: "./planningApprovalTypeFormView.html",
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlanningApprovalTypeFormViewComponent extends PlanningApprovalTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	@ViewChild(GridComponent) dataGrid: GridComponent;
	
	// Reactive state as signals
	readOnly = signal<boolean>(false);
	record = signal<GPlanningApprovalType>({} as GPlanningApprovalType);
	disabledState = signal<DisabledState>({
		dateModified: false, approvalType: false, approvalDesc: false, 
		businessUnit: false, revisedBy: false, dateRevised: false
	});
	gridData = signal<GPlanApprTypeApprGrp[]>([]);
	currentRecordIndex: number;
	currentSelectedRecord = signal<GPlanApprTypeApprGrp>({});
	visibleItems = signal<GPlanApprTypeApprGrp[]>([]);
	customEditField = signal<{approvalGroup?: string}>({});
	approvalGroupGridHelper: GridHelper;
	approvalGroupGridDataSource: TipGridDataSource<GPlanApprTypeApprGrp>;
	approvalGroupGridConfig: TipGridConfig<GPlanApprTypeApprGrp>;
	gridListContainer: string;
	genericName: string;
	formMode: string;
	oldDataForCancel = signal<any>(null);
	openFindFormIndex: any;
	disableBtn = signal<{ New: boolean; Delete: boolean; Accept: boolean; Cancel: boolean; }>({
		New: false, Delete: false, Accept: false, Cancel: false
	});
	templateFindFormDataField = signal<string>('');
	alreadySelectedTemplateDescription = signal<string>('');
	notificationTemplateType = signal<string>('');
	
	// Computed signals for derived values
	isFormDisabled = computed(() => this.readOnly() || !this.record() || this.record().rStatus === "I");
	isRecordEmpty = computed(() => !this.record() || Object.keys(this.record()).length === 0);
	canEdit = computed(() => !this.isFormDisabled() && this.record().businessUnit === this.userData?.businessUnit);
	hasCurrentRecord = computed(() => !!this.currentSelectedRecord());
	hasValidApprovalType = computed(() => !!this.record().planningApprovalType);
	
	// Non-signal properties for complex grid objects
	gridConfig: TipGridConfig<GPlanApprTypeApprGrp>;

	reassigneeFindForm = viewChild(ReassigneeFindFormComponent);
	originalGridData = signal<GPlanApprTypeApprGrp[]>([]);

	notificationTemplateFindForm = viewChild(NotificationTemplateFindFormComponent);

	constructor(private planningApprovalTypeFormViewService: PlanningApprovalTypeFormViewService,
		planningApprovalTypeDomain: PlanningApprovalTypeDomain,
		uiRouter: UIRouter, tipSharedService: TipSharedService, private messageDialogBoxService: MessageDialogBoxService) {

		super("planningApprovalTypeFormView", uiRouter, planningApprovalTypeDomain, tipSharedService);

		this.readOnly.set(this.domain.screenIsViewOnly);
        this.angularDataService = tipSharedService.angularDataService;
		this.setDefaultPlanApproval();

		this.disabledState.set({
			"approvalType": true,
			"approvalDesc": true,
			"businessUnit": true,
			"revisedBy": true,
			"dateRevised": true,
			"dateModified": true,
		});

		//BROWSE MODE
		if (this.domain.formMode != this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
			this.setFormBrowseMode();
		}

		//NEW MODE
		if (this.domain.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
			this.setFormNewMode();
		}

		this.setupApprovalGrid();
	}

	ngOnInit(): void {
		super.onInit();
		this.subscribeEvents();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridConfig = this.getListGridConfig()
	}

	getGridInstance() {
		return this.dataGrid.getGridInstance();
	}

	setDefaultPlanApproval() {
		this.record.set({
			"planningApprovalType": '',
			"planningApprovalDesc": '',
			"businessUnit": '',
			"requireCompleteCm": "F",
			"sendEmailAtStatusWaiting": "F",
			"activateParallelEmail": "F",
			"mfgPlanNotiTemplt": "Default Mfg. Plan Template",
			"workOrderNotiTemplt": "Default Work Order Template"
		});
	}

	subscribeEvents() {
		this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_RECORD_CHANGED', () => {
			this.setFormBrowseMode();
		});

		//EDIT MODE/NEW MODE
		this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_ACCEPT', () => {
			this.saveChanges();
		});
		this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_CANCEL', () => {
			this.cancelEditChanges();
		});
		this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_ADD', () => {
			this.setFormNewMode();
		});

		//DELETE MODE
		this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_DELETED', () => {
			this.setFormBrowseMode();
		});
	}

	valueChanged() {
		if (this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE) {
			this.setFormEditMode();
		} else if (this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
			//Not doing anyting

		} else if (this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
			//Not doing anyting
		}
	}

	setFormBrowseMode() {
		if (objectIsEmpty(this.domain.currentSelectedRecord)) {
			this.formMode = GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
			this.setDefaultPlanApproval();
			this.domain.setBrowseModeBtnState();
			this.resetBtnState(false);
			return;
		}
		this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
		//Set enable/disable state
		const currentDisabledState = this.disabledState();
		const currentRecord = this.record();
		this.disabledState.set({
			...currentDisabledState,
			approvalType: true,
			approvalDesc: this.readOnly()
				|| objectIsEmpty(currentRecord)
				|| this.domain.currentRecordIndex == -1
				|| currentRecord.rStatus == 'I'
				|| currentRecord.businessUnit != this.userData.businessUnit
		});

		const updatedDisabledState = this.disabledState();
		this.disabledState.set({
			...updatedDisabledState,
			revisedBy: true,
			dateModified: true,
			businessUnit: true
		});
		this.domain.formMode = GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
		this.formMode = GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
		
		this.domain.setBrowseModeBtnState();
		this.resetBtnState(false);
		this.loadApprovalsList();
	}

	setFormEditMode() {
		this.domain.setEditModeBtnState();
		this.domain.formMode = GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
	}

	setFormNewMode() {
		//Set enable/disable state
		this.disabledState.set({
			approvalType: false,
			approvalDesc: false,
			businessUnit: true,
			revisedBy: true,
			dateModified: true,
			dateRevised: true
		});
		this.record.set({
			"planningApprovalType": '',
			"planningApprovalDesc": '',
			"requireCompleteCm": "F",
			"rStatus": 'A',
			"businessUnit": this.userData.businessUnit,
			"sendEmailAtStatusWaiting": "F",
			"activateParallelEmail": "F",
			"mfgPlanNotiTemplt": "Default Mfg. Plan Template",
			"workOrderNotiTemplt": "Default Work Order Template"
		});

		//Disable/Clear the grid.
		this.resetBtnState(true);
		this.resetApprovalsDomain();
	}

	cancelEditChanges() {
		this.setFormBrowseMode();
	}

	saveChanges() {
		let saveParam = {
			"approvalType": lodash.cloneDeep(this.record()) as GPlanningApprovalType,
			"businessUnit": this.userData.businessUnit,
			"isNew": this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW
		};

		if (this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT
			&& !this.validateEditedRecord()) {
			return;
		} else if (this.domain.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW
			&& !this.validateNewRecord()) {
			return;
		}

		this.planningApprovalTypeFormViewService.saveUpdatePlanningApprovalType(saveParam)
			.subscribe(data => {
				if (data.message) {
					//DUPLICATE_RECORD_IN_OTHER_BU
					let warningMessage = this.vari[0][data.message];
					warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_APPROVAL_TYPE);
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
						.then(() => {
							this.focusPlanningApprovalType();
						});
				} else {
					if (this.domain.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
						this.domain.recordInserted(data.gplanningApprovalType);
					} else {
						this.domain.recordUpdated(data.gplanningApprovalType);
					}
					//Browse State
					this.domain.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
					this.domain.setBrowseModeBtnState();
					this.setFormBrowseMode();
				}
			});
	}

	validateEditedRecord() {
		return true;
	}

	validateNewRecord() {
		if (!this.record().planningApprovalType) {
			let warningMessage = this.vari[0].ENTER_VALID_APPROVAL_TYPE;
			this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
				.then(() => {
					this.focusPlanningApprovalType();
				});

			return false;
		}
		return true;
	}

	focusPlanningApprovalType() {
		$('#planningApprovalType').focus();
	}

	/*Start Approval Grid*/
	setupApprovalGrid() {
		this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_RELATION_GRID_CONTAINER;
		this.genericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_RELATION_GRID_GENERIC_NAME;
		this.resetApprovalsDomain();
	}

	getListGridConfig() {
		let gridConfig = GridComponent.getGridDefaultConfig<GPlanApprTypeApprGrp>(this.gridListContainer);
		gridConfig.columns = this.planningApprovalTypeFormViewService.getGridColumns(this.vari[0]);
		gridConfig.columnAutoWidth = true;
		gridConfig.wordWrapEnabled = true;
		gridConfig.export = {
			"enabled": true
		};
		gridConfig.scrolling.mode = "standard"
		gridConfig.height = 500;

		//***Editing Start
		gridConfig['editing'] = {
			"mode": 'row',
		};

		gridConfig.onRowInserting = (e) => {
			e.cancel = this.saveApprovalRecord(e.data)
				.then(() => {
					this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
					return Promise.resolve(false);
				}). catch(err => {
					return Promise.resolve(true);
				});
		};

		gridConfig.onEditingStart = (e) => {
			if (this.domain.screenIsViewOnly || !this.record() || !this.record().businessUnit || this.record().businessUnit != this.userData.businessUnit) {
				e.cancel = true;
			}
		};

		gridConfig.onRowRemoved = () => {
			this.delete();
		};

		//**Editing End */

		//For Accept/Cancel Button enable***
		gridConfig.onEditorPreparing = (e) => {
			if (e.dataField == "approvalGroup") {
				e.editorOptions.onValueChanged = (args) => {
					e.row.data.approvalGroup = args.value;
					this.gridValueChanged('approvalGroup', args.value);
				};
				e.editorOptions.onKeyDown = (args) => {
					this.gridKeyDown('approvalGroup', args);
				};
			}
			if (e.dataField == "asmntOrder") {
				e.editorOptions.onValueChanged = (args) => {
					$log.info('onValueChanged', args);
					e.row.data.asmntOrder = args.value;
					this.gridValueChanged('asmntOrder', args.value);
				};
				e.editorOptions.onKeyDown = (args) => {
					this.gridKeyDown('asmntOrder', args);
				};
			}
		};
		//***End */

		//Selection Handle/Double click editing***
		gridConfig.onSelectionChanged = (e) => {
			//Do not select/edit another row if there is already a row editing
			if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT ||
				this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
				var selectedRows = e.selectedRowKeys;
				e.component.deselectRows(selectedRows);
			}
		};
		gridConfig.onRowClick = (e) => {
			if (e.rowType !== "data") {
				return;
			} else if (e.data) {
				//Do not select/edit another row if there is already a row editing
				if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT ||
					this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW || this.record().rStatus == "I") {
					return;
				}

				//Focus current row
				this.currentRecordIndex = e.rowIndex;
				this.selectRow(e.data);

				//On double click enable, editing, check if its eligible to edit
				if (this.isReadOnly()) {
					return;
				}

				if (gridDoubleClick(e)) {
					this.customEditField.update(field => ({...field, approvalGroup: e.data.approvalGroup}));
					this.oldDataForCancel.set(lodash.cloneDeep(e.data));
					e.component.editRow(e.rowIndex);
				}
			}
		};
		//**End */

		//Setup the data items
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			superOnContentReady(e);
			//On Editing mode, disable the filter/sort/grouping
			$log.info('onContentReady', e);
			let grid = e.component;
			let visibleItems = grid.getDataSource().items();
			this.visibleItems.set(visibleItems);
			let lastSelectedRow = this.currentSelectedRecord();
			let keys = grid.getSelectedRowKeys();
			if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}) && this.gridData() && this.gridData().length > 0)) {
				e.component.selectRowsByIndexes([0]);
				this.selectRow(this.gridData()[0]);
			} else if (lastSelectedRow) {
				this.changeSelectedRow();
			}
		};
		return gridConfig;
	}

	changeSelectedRow() {
		let dataGrid = this.getGridInstance();
		dataGrid.selectRows([this.currentSelectedRecord()], false);
	}

	onApprovalValueChanged(e: ValueChangedEvent) {
		this.customEditField.update(field => ({...field, approvalGroup: e.value.toUpperCase()}));
		this.gridValueChanged('approvalGroup', this.customEditField().approvalGroup);
	}

	/*CRUD Events */

	deleteRecord() {
		let datagrid = this.getGridInstance();
		datagrid.deleteRow(this.currentRecordIndex);
	}

	delete() {
		let record = this.currentSelectedRecord();
		this.currentSelectedRecord.update(selectedRecord => ({...selectedRecord, dateModified: dateToFrmtDateDetailedWithoutAmPm(record.dateModified)}));
		this.planningApprovalTypeFormViewService
			.deleteApprovalGroup(record)
			.subscribe(response => {
				if (response.message && response.message != 'RECORD_DELETED') {
					let warningMessage = response.message;
					this.messageDialogBoxService.show(warningMessage,
						this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.currentRecordIndex = -1;
					this.resetBtnState(false);
					this.setApprovalsBrowseModeBtnState();
				}
			});
	}

	newRecord() {
		this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW;
		this.originalGridData.set(lodash.clone(this.gridData()));
		const newRecord = {
			"approvalGroup": '',
			"asmntOrder": null,
			"gPlanApprTypeApprGrpPk": 0
		};
		this.currentSelectedRecord.set(newRecord);
		this.customEditField.update(field => ({...field, approvalGroup: ''}));
		setTimeout(() => {
			this.setApprovalsEditModeBtnState();
		}, 0);
		let datagrid = this.getGridInstance();
		datagrid.addRow();
	
	}

	cancelChange() {
		if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
			this.currentSelectedRecord.update(selectedRecord => ({
				...selectedRecord,
				approvalGroup: this.oldDataForCancel().approvalGroup,
				asmntOrder: this.oldDataForCancel().asmntOrder
			}));
		}
		let datagrid:dxDataGrid = this.dataGrid.getGridInstance();
		datagrid.cancelEditData();
		this.gridData.set(lodash.clone(this.originalGridData()));
		datagrid.refresh();

		this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;

		setTimeout(() => {
			this.setApprovalsBrowseModeBtnState();
		}, 0);
	}

	acceptChange() {
		let datagrid = this.getGridInstance();
		let that = this;
		this.currentSelectedRecord.update(selectedRecord => ({
			...selectedRecord,
			approvalGroup: this.customEditField().approvalGroup
		}));
		datagrid.saveEditData().then((e) => {
			//We need to additionaly handle update here,
			//because onRowUpdating will not fire bacase of custom edit template
			if (that.formMode == GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
				that.saveApprovalRecord()
					.then(() => {
						this.formMode = GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
					})
					.catch(() => {
						datagrid.editRow(this.currentRecordIndex);
					});
			}
		});
	}

	async saveApprovalRecord(data?) {
		if (!this.customEditField().approvalGroup) {
			let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
			await this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
			this.focusGridApprovalGroupField();
			return;
		}

		let saveParam = {
			"businessUnit": this.userData.businessUnit,
			"planApprTypeApprGrpList": []
		};

		if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
			let apprGrp = data;
			apprGrp.planningApprovalType = this.record().planningApprovalType;
			apprGrp.businessUnit = this.userData.businessUnit;
			apprGrp.approvalGroup = this.customEditField().approvalGroup;
			apprGrp.origBusinessUnit = this.userData.businessUnit;
			saveParam.planApprTypeApprGrpList.push(apprGrp);
		} else {
			saveParam.planApprTypeApprGrpList = [this.visibleItems[this.currentRecordIndex]];
		}

		if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT
			&& !this.validateApprovalEditedRecord()) {
			return;
		} else if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW
			&& !this.validateApprovalNewRecord()) {
			return;
		}

		const data2 = await this.planningApprovalTypeFormViewService.saveUpdateApprovalGroup(saveParam).toPromise();
		if (data2.message) {
			let warningMessage = data2.message;
			await this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
			this.focusGridApprovalGroupField();
		} else {
			this.domain.currentSelectedRecord.whoModified = data2.approvalType.whoModified;
			this.domain.currentSelectedRecord.dateModified = data2.approvalType.dateModified;
			this.setApprovalsBrowseModeBtnState();
			this.domain.dispatchEvent('APPROVAL_TYPE_RECORD_CHANGED');
		}
	}

	loadApprovalsList() {
		if (this.record()) {
			let params = {
				"planningApprovalType": this.record().planningApprovalType,
				"businessUnit": this.userData.businessUnit,
			};

			this.planningApprovalTypeFormViewService.getApprovalGroupRelationList(params)
				.subscribe(data => {
					if (data.message) {
						let warningMessage = data.message;
						this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
							.then(() => {
								this.focusGridApprovalGroupField();
							});
					} else {
						this.gridData.set([]);
						this.currentRecordIndex = -1;
						this.currentSelectedRecord.set({});

						if (data.gplanApprTypeApprGrpList != null) {
							this.gridData.set(data.gplanApprTypeApprGrpList);

							this.currentRecordIndex = -1;
							this.currentSelectedRecord.set({});
						}
					}
				});
		}
	}

	isReadOnlyAppr(record) {
		if (this.gridData() && this.gridData().length == 0) {
			return false;
		} else if (record && record.businessUnit != this.userData.businessUnit) {
			return true;
		}
		return false;
	}

	validateApprovalEditedRecord() {
		if (!this.record().planningApprovalType) {
			let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
			this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
				.then(() => {
					this.focusGridApprovalGroupField();
				});

			return false;
		}
		return true;
	}

	validateApprovalNewRecord() {
		if (!this.record().planningApprovalType) {
			let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
			this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
				.then(() => {
					this.focusGridApprovalGroupField();
				});
			return false;
		}
		return true;
	}

	resetApprovalsDomain() {
		this.gridData.set([]);
		this.currentRecordIndex = -1;
		this.currentSelectedRecord.set({});
		this.visibleItems.set([]);
		this.customEditField.set({});
	}

	resetBtnState(isInNewMode) {
		if (isInNewMode) {
			this.disableBtn.set({
				"New": true,
				"Delete": true,
				"Accept": true,
				"Cancel": true
			});
		} else {
			this.disableBtn.set({
				"New": this.isReadOnly() || objectIsEmpty(this.record()) || !this.record().planningApprovalType || this.record().rStatus == "I",
				"Delete": true,
				"Accept": true,
				"Cancel": true
			});
		}
	}

	isReadOnly(data?) {
		if (data && data.businessUnit != this.userData.businessUnit) {
			return true;
		}
		return this.readOnly() || !this.record() || this.record().rStatus === "I";
	}
	/* Button States*/
	setApprovalsBrowseModeBtnState() {
		this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;

		let index = this.currentRecordIndex;

		if (this.visibleItems.length > 1) {
			this.disableBtn.set({
				"New": this.isReadOnly() || (this.domain.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW),

				"Delete": (this.visibleItems.length == 0)
					|| (this.currentRecordIndex == -1)
					|| this.isReadOnly(this.currentSelectedRecord()),

				"Accept": true,
				"Cancel": true
			});
		} else {
			this.disableBtn.set({
				"New": this.isReadOnly(this.currentSelectedRecord()) || (this.domain.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) || (this.currentSelectedRecord && !Boolean(this.currentSelectedRecord().planningApprovalType)),
				"Delete": (this.visibleItems.length == 0)
					|| (this.currentRecordIndex == -1)
					|| this.isReadOnly(this.currentSelectedRecord()),
				"Accept": true,
				"Cancel": true
			});
		}
	}

	setApprovalsEditModeBtnState() {
		this.disableBtn.set({
			"New": true,
			"Delete": true,
			"Accept": false,
			"Cancel": false
		});
	}

	/*Utils */
	selectRow(row) {
		this.currentSelectedRecord.set(row);
		this.currentRecordIndex = this.visibleItems().indexOf(row);
		let dataGrid = this.getGridInstance();
		dataGrid.selectRows(row, false);
		this.setApprovalsBrowseModeBtnState();
		this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
	}

	gridValueChanged(field, value) {
		this.setOriginalApprovalGroupRelRecord();
		if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE) {
			this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
		}
		if (this.currentSelectedRecord()) {
			this.currentSelectedRecord.update(selectedRecord => ({ ...selectedRecord, [field]: value }));
		}
		setTimeout(() => {
			this.setApprovalsEditModeBtnState();
		}, 0);
	}

	gridKeyDown(field, value) {
		if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE)
			this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
		setTimeout(() => {
			this.setApprovalsEditModeBtnState();
		}, 0);
	}

	openFindForm(index, isNewlyInsertedRow) {
		if (this.isValidForEditingApprovalGroup(index, isNewlyInsertedRow)) {
			this.openFindFormIndex = index;
			this.reassigneeFindForm()?.showPersonApprovalFindForm(false);
		}
	}

	approvalGroupClickOk(data) {
		if (data) {
			this.setOriginalApprovalGroupRelRecord();
			let dxdatagrid = this.getGridInstance();
			if (this.formMode != this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
				let record = dxdatagrid.getKeyByRowIndex(this.openFindFormIndex);
				record.approvalGroup = data;
				this.currentSelectedRecord.set(record);
			}
			this.currentRecordIndex = this.openFindFormIndex;
			this.customEditField.update(field => ({...field, approvalGroup: data}));
			dxdatagrid.cellValue(this.currentRecordIndex, 'approvalGroup', data);
			if (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE) {
				this.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
			}
			setTimeout(() => {
				this.setApprovalsEditModeBtnState();
			}, 0);
		}
	}

	focusGridApprovalGroupField() {
		let approvalGroupField = $('#approvalGroup');
		if (approvalGroupField) {
			approvalGroupField.focus();
		}
	}

	setOriginalApprovalGroupRelRecord() {
		if (this.formMode != this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT && this.currentSelectedRecord()) {
			this.oldDataForCancel.set(lodash.cloneDeep(this.currentSelectedRecord()));
		}
	}

	isValidForEditingApprovalGroup(index, isNewlyInsertedRow) {
		return !this.readOnly() && ((this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW && isNewlyInsertedRow == 0)
			|| (this.formMode != this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW && (this.formMode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE || this.currentRecordIndex == index)));
	}

	openNotificationTemplateFindForm(dataField?: string, templateType?: string): void {
        this.templateFindFormDataField.set(dataField);
		this.notificationTemplateType.set(templateType);
		this.alreadySelectedTemplateDescription.set(this.record()[this.templateFindFormDataField()]);
		
		// Use setTimeout to ensure viewChild is populated after change detection
		setTimeout(() => {
			this.notificationTemplateFindForm()?.showFindForm();
		}, 0);
    }

	notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.record()[this.templateFindFormDataField()] = template.description;
            this.valueChanged();
        }
    }

	isDisable(): boolean {
		return this.readOnly() || !this.record() || this.record().rStatus == 'I' || this.record().businessUnit != this.userData.businessUnit;
	}

	cleanup(eventType, event) {
		$log.info("cleanup eventType =" + eventType);
		switch (eventType) {
			case "stateChange":
				super.cleanup();
				if (this.domain.recordEdited) {
					let warningMessage = this.vari[0].SAVE_DATA_WARNING;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					return false;
				}
				return true;
			default: return super.cleanup(eventType, event);
		}
	}

	// Helper methods for signal updates with ngModel
	updateRecordField(field: string, value: any): void {
		this.record.update(currentRecord => ({ ...currentRecord, [field]: value }));;
		this.valueChanged();
	}

	getRecordField(field: string): any {
		return this.record()[field];
	}

	updateCustomEditField(field: string, value: any): void {
		this.customEditField.update(customField => ({ ...customField, [field]: value }));
	}
}
