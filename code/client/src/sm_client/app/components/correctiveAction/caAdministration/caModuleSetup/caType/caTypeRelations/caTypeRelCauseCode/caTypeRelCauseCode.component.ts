// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { CaTypeDomain } from '../../caType.domain';
import { CaTypeService } from '../../caType.service';
import CaTypeCommonController from '../../caTypeCommonController';
import { CaTypeCauseCdRelDTO } from '../../../../../../../common/dataservice/dto/caTypeCauseCdRelDTO.model';
import { RelationTabInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTab.interface';
import { TipGridConfig } from '../../../../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../../../../tipBasicComponents/grid/grid.component';
import { GenericRelationTabUtils } from '../../../../../../common/genericRelationTabUtils/genericRelationTab.utils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { CaTypeRelCauseCodeService } from './caTypeRelCauseCode.service';
import { CauseCodeFindFormComponent } from '../../../../../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component';

@Component({
	selector: 'ca-type-rel-cause-code',
	templateUrl: './catypeRelCauseCode.html'
})
export class CaTypeRelCauseCode extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
	RelationTabInterface<CaTypeCauseCdRelDTO, CaTypeDomain, CaTypeRelCauseCodeService> {

	domain: CaTypeDomain;
	relationService: CaTypeRelCauseCodeService;
	fromModule: string;
	selectedRelationIndex: number;
	selectedRelation: CaTypeCauseCdRelDTO;
	selectedRelationOriginalData: CaTypeCauseCdRelDTO;
	relationIsScreenReadOnly: boolean;
	isCreatingNewRelation: boolean;
	disableDeleteButton: boolean;
	selectMultipleRelation: boolean;
	gridData: CaTypeCauseCdRelDTO[];
	gridHelper: GridHelper;
	gridConfig: TipGridConfig<CaTypeCauseCdRelDTO>;
	gridContainer: string;
	gridContainerGenericName: string;
	parentScope: CaTypeRelCauseCode;

	@ViewChild("caTypeRelCauseCodeGrid") dataGrid: GridComponent;
	@ViewChild(CauseCodeFindFormComponent) causeCodeFindFormComponent: CauseCodeFindFormComponent;
	userData: any;

	constructor(relationService: CaTypeRelCauseCodeService, caTypeDomain: CaTypeDomain,
		caTypeService: CaTypeService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
		super("caTypeRelCauseCode", caTypeService, caTypeDomain, uiRouter, tipSharedService);
		this.relationService = relationService;
		this.domain = caTypeDomain;
	}

	ngOnInit(): void {
		super.onInit();
		this.parentScope = this;
		this.fromModule = "CA_APPROVALS_NO_DEFAULT";
		this.gridData = [];
		this.selectedRelation = {};
		this.gridContainer = this.enums.CA_TYPE_REL_CAUSE_CODE_LIST_GRID_CONTAINER;
		this.gridContainerGenericName = this.enums.CA_TYPE_REL_CAUSE_CODE_LIST_GRID_GENERIC_NAME;
		this.selectedRelationIndex = 0;
		this.isCreatingNewRelation = false;
		this.domain.relationDataEdited = false;
		this.setEditingAccess();

		this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
			this.loadGridData();
			this.setEditingAccess();
		});

		this.subscribeToEventQueueService(this.domain, "CA_SHOW_HISTORY_CHANGED", () => {
			this.setEditingAccess();
		});
	}

	ngAfterViewInit() {
		this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
		this.loadGridData();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	setEditingAccess() {
		if (this.userData.menuAccessMap.CAtsCauseCodeRelations182 && this.userData.menuAccessMap.CAtsCauseCodeRelations182.accessType == 'E') {
			if (this.domain.currentSelectedRecord) {
				this.relationIsScreenReadOnly = this.domain.showHistory;
			} else {
				this.relationIsScreenReadOnly = true;
			}
		} else {
			this.relationIsScreenReadOnly = true;
		}
	}

	loadGridData() {
		this.gridConfig = this.getGridConfig();
		if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
			let params = {
				"type": this.domain.currentSelectedRecord.type,
				"businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
			};

			this.relationService.getRelationRecordList(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data.caTypeCauseCdRelList != null) {
						this.gridData = data.caTypeCauseCdRelList;
					} else {
						this.gridData = [];
					}
				}
			});
		}
	}

	getGridConfig() {
		let gridColumns = this.relationService.getGridColumns(this.vari[0]);
		let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeCauseCdRelDTO,
			CaTypeDomain, CaTypeRelCauseCodeService>(this, gridColumns, this.domain);

		gridConfig.onCellClick = (e) => {
			if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
				this.disableDeleteButton = true;
				e.component.columnOption("groupId", "allowEditing", false);
				e.component.columnOption("asmntOrder", "allowEditing", false);
				e.component.columnOption("asmntOrder", "cssClass", "readOnly");
				e.component.columnOption("locateCode", "allowEditing", false);
			} else {
				this.disableDeleteButton = false;
				e.component.columnOption("groupId", "allowEditing", true);
				e.component.columnOption("asmntOrder", "allowEditing", true);
				e.component.columnOption("asmntOrder", "cssClass", "");
				e.component.columnOption("locateCode", "allowEditing", true);
			}
			if (this.domain.relationDataEdited == false) {
				if (e.data) {
					this.selectedRelationIndex = this.gridData.indexOf(e.data);
					e.component.selectRowsByIndexes([this.selectedRelationIndex]);
				}
				this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
			}
		};

		gridConfig.onEditorPreparing = (e) => {
			if (e.dataField == 'asmntOrder') {
				e.editorOptions.onValueChanged = (args) => {
					$log.info('onValueChanged', args);
					if (e.row) {
						e.row.data.asmntOrder = args.value;
						this.domain.relationDataEdited = true;
					}
				};
			}
		};

		return gridConfig;
	}

	showFindFormEllipsis(data) {
		return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
	}

	onCauseCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.causeCode = e.value.toUpperCase();
		this.domain.relationDataEdited = true;
	}

	openGridCauseCodeFindForm(index) {
		this.selectMultipleRelation = false;
		if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
			this.causeCodeFindFormComponent.showFindForm("CA", this.selectMultipleRelation);
		}
	}

	causeCodeGridClickOK(selectedRows) {
		if (this.selectMultipleRelation) {
			if (selectedRows && selectedRows.length > 0) {
				let exist = selectedRows.some(item => this.gridData.some(item2 => item2.causeCode == item.causeCode));
				if (exist) {
					let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let self = this;
					selectedRows.forEach(function (element) {
						if (element.causeCode) {
							let params = {
								"caTypeCauseCdRelRecord": {
									"caType": self.domain.currentSelectedRecord.type,
									"causeCode": element.causeCode,
									"origBusinessUnit": element.businessUnit,
									"businessUnit": self.userData.businessUnit
								},
								"isNew": true
							};

							self.relationService.updateSaveRelationRecord(params).subscribe(data => {
								if (data.message) {
									let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
									self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
								} else {
									self.gridData.push(data.caTypeCauseCdRelRecord);
								}
							});
						}
					});
				}
			}
		} else {
			if (selectedRows && selectedRows[0] && selectedRows[0].causeCode) {
				this.selectedRelation.causeCode = selectedRows[0].causeCode;
				this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
				this.selectedRelation.causeLongDesc = selectedRows[0].causeLongDesc;
				this.domain.relationDataEdited = true;
			}
		}

	}

	insertMultipleRelation() {
		this.selectMultipleRelation = true;
		this.causeCodeFindFormComponent.showFindForm("CA", this.selectMultipleRelation);
	}

	addRelation() {
		this.isCreatingNewRelation = true;
		this.domain.relationDataEdited = true;
		let newRelation = {
			"caType": this.domain.currentSelectedRecord.type,
			"causeCode": null,
			"causeLongDesc": null,
			"origBusinessUnit": this.userData.businessUnit,
			"businessUnit": this.userData.businessUnit
		};
		this.gridData.push(newRelation);
		this.selectedRelation = newRelation;
		this.selectedRelationIndex = this.gridData.length - 1;
		let dataGrid = this.dataGrid.getGridInstance();
		dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
		this.openGridCauseCodeFindForm([this.selectedRelationIndex]);
	}

	cancelRelationChanges() {
		if (this.isCreatingNewRelation) {
			this.gridData.splice(this.gridData.length - 1, 1);
			if (this.gridData.length > 0) {
				this.selectedRelationIndex = 0;
				this.selectedRelation = this.gridData[this.selectedRelationIndex];
				let dataGrid = this.dataGrid.getGridInstance();
				dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
			}
		} else {
			this.selectedRelation = this.selectedRelationOriginalData;
			this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
		}
		this.isCreatingNewRelation = false;
		this.domain.relationDataEdited = false;
	}

	saveRelationChanges() {
		let params = {
			"caTypeCauseCdRelRecord": this.selectedRelation,
			"isNew": this.isCreatingNewRelation
		};

		if (params.caTypeCauseCdRelRecord.causeCode) {
			this.relationService.updateSaveRelationRecord(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let index = this.gridData.indexOf(this.selectedRelation);
					if (index != -1) {
						this.gridData[index] = data.caTypeCauseCdRelRecord;
					}
					this.isCreatingNewRelation = false;
					this.domain.relationDataEdited = false;
				}
			});
		} else {
			let warningMessage = this.vari[0].ENTER_VALID_CAUSE_CODE;
			this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
	}

	openDeleteRelationConfirmation() {
		this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.deleteRelation();
				}
			});
	}

	deleteRelation() {
		let params = {
			"caType": this.selectedRelation.caType,
			"causeCode": this.selectedRelation.causeCode,
			"businessUnit": this.selectedRelation.businessUnit
		};

		this.relationService.deleteRelationRecord(params).subscribe(data => {
			if (data.message) {
				let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
				this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.removeFromRelationGrid();
			}
		});
	}

	removeFromRelationGrid() {
		if (this.gridData && this.gridData.length > 0) {
			let index = this.gridData.indexOf(this.selectedRelation);
			if (index != -1) {
				this.gridData.splice(index, 1);
				if (this.gridData.length > 0) {
					if (this.gridData.length == index) {
						this.selectedRelationIndex--;
					}
					let dataGrid = this.dataGrid.getGridInstance();
					dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
					this.selectedRelation = this.gridData[this.selectedRelationIndex];
				} else {
					this.selectedRelationIndex = 0;
					this.selectedRelation = {};
				}
			}
		}
	}
}
