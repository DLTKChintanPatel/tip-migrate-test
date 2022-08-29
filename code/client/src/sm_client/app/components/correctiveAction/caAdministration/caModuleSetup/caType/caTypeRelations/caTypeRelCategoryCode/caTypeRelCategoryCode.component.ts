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
import { CaTypeCategoryCdRelDTO } from '../../../../../../../common/dataservice/dto/caTypeCategoryCdRelDTO.model';
import { RelationTabInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTab.interface';
import { TipGridConfig } from '../../../../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../../../../tipBasicComponents/grid/grid.component';
import { GenericRelationTabUtils } from '../../../../../../common/genericRelationTabUtils/genericRelationTab.utils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { CaTypeRelCategoryCodeService } from './caTypeRelCategoryCode.service';
import { CategoryCodeFindFormComponent } from '../../../../../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.component';

@Component({
	selector: 'ca-type-rel-category-code',
	templateUrl: './catypeRelCategoryCode.html'
})
export class CaTypeRelCategoryCode extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
	RelationTabInterface<CaTypeCategoryCdRelDTO, CaTypeDomain, CaTypeRelCategoryCodeService> {

	domain: CaTypeDomain;
	relationService: CaTypeRelCategoryCodeService;
	fromModule: string;
	selectedRelationIndex: number;
	selectedRelation: CaTypeCategoryCdRelDTO;
	selectedRelationOriginalData: CaTypeCategoryCdRelDTO;
	relationIsScreenReadOnly: boolean;
	isCreatingNewRelation: boolean;
	disableDeleteButton: boolean;
	selectMultipleRelation: boolean;
	gridData: CaTypeCategoryCdRelDTO[];
	gridHelper: GridHelper;
	gridConfig: TipGridConfig<CaTypeCategoryCdRelDTO>;
	gridContainer: string;
	gridContainerGenericName: string;
	parentScope: CaTypeRelCategoryCode;

	@ViewChild("caTypeRelCategoryCodeGrid") dataGrid: GridComponent;
	@ViewChild(CategoryCodeFindFormComponent) categoryCodeFindFormComponent: CategoryCodeFindFormComponent;
	userData: any;

	constructor(relationService: CaTypeRelCategoryCodeService, caTypeDomain: CaTypeDomain,
		caTypeService: CaTypeService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
		super("caTypeRelCategoryCode", caTypeService, caTypeDomain, uiRouter, tipSharedService);
		this.relationService = relationService;
		this.domain = caTypeDomain;
	}

	ngOnInit(): void {
		super.onInit();
		this.parentScope = this;
		this.fromModule = "CA_APPROVALS_NO_DEFAULT";
		this.gridData = [];
		this.selectedRelation = {};
		this.gridContainer = this.enums.CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_CONTAINER;
		this.gridContainerGenericName = this.enums.CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_GENERIC_NAME;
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
		if (this.userData.menuAccessMap.CAtsCategoryCodeRelations182 && this.userData.menuAccessMap.CAtsCategoryCodeRelations182.accessType == 'E') {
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
					if (data.caTypeCategoryCdRelList != null) {
						this.gridData = data.caTypeCategoryCdRelList;
					} else {
						this.gridData = [];
					}
				}
			});
		}
	}

	getGridConfig() {
		let gridColumns = this.relationService.getGridColumns(this.vari[0]);
		if (!this.domain.currentSelectedRecord.enableApprovalRelationValue) {
			let locationCodeColumnIndex = gridColumns.findIndex(item => item["dataField"] == 'locateCode');
			if (locationCodeColumnIndex != -1) {
				gridColumns.splice(locationCodeColumnIndex, 1);
			}
		}
		let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeCategoryCdRelDTO,
			CaTypeDomain, CaTypeRelCategoryCodeService>(this, gridColumns, this.domain);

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

	onCategoryCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.caCategory = e.value.toUpperCase();
		this.domain.relationDataEdited = true;
	}

	openGridCategoryCodeFindForm(index) {
		this.selectMultipleRelation = false;
		if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
			this.categoryCodeFindFormComponent.showFindForm("CA", this.selectMultipleRelation);
		}
	}

	categoryCodeFindFormGridClickOK(selectedRows) {
		if (this.selectMultipleRelation) {
			if (selectedRows && selectedRows.length > 0) {
				let exist = selectedRows.some(item => this.gridData.some(item2 => item2.caCategory == item.category));
				if (exist) {
					let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let self = this;
					selectedRows.forEach(function (element) {
						if (element.category) {
							let params = {
								"caTypeCategoryCdRelRecord": {
									"caType": self.domain.currentSelectedRecord.type,
									"caCategory": element.category,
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
									self.gridData.push(data.caTypeCategoryCdRelRecord);
								}
							});
						}
					});
				}
			}
		} else {
			if (selectedRows && selectedRows[0] && selectedRows[0].category) {
				this.selectedRelation.caCategory = selectedRows[0].category;
				this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
				this.selectedRelation.categoryDesc = selectedRows[0].categoryDesc;
				this.domain.relationDataEdited = true;
			}
		}

	}

	insertMultipleRelation() {
		this.selectMultipleRelation = true;
		this.categoryCodeFindFormComponent.showFindForm("CA", this.selectMultipleRelation);
	}

	addRelation() {
		this.isCreatingNewRelation = true;
		this.domain.relationDataEdited = true;
		let newRelation = {
			"caType": this.domain.currentSelectedRecord.type,
			"caCategory": null,
			"categoryDesc": null,
			"origBusinessUnit": this.userData.businessUnit,
			"businessUnit": this.userData.businessUnit
		};
		this.gridData.push(newRelation);
		this.selectedRelation = newRelation;
		this.selectedRelationIndex = this.gridData.length - 1;
		let dataGrid = this.dataGrid.getGridInstance();
		dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
		this.openGridCategoryCodeFindForm([this.selectedRelationIndex]);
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
			"caTypeCategoryCdRelRecord": this.selectedRelation,
			"isNew": this.isCreatingNewRelation
		};

		if (params.caTypeCategoryCdRelRecord.caCategory) {
			this.relationService.updateSaveRelationRecord(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let index = this.gridData.indexOf(this.selectedRelation);
					if (index != -1) {
						this.gridData[index] = data.caTypeCategoryCdRelRecord;
					}
					this.isCreatingNewRelation = false;
					this.domain.relationDataEdited = false;
				}
			});
		} else {
			let warningMessage = this.vari[0].ENTER_VALID_CATEGORY_CODE;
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
			"caCategory": this.selectedRelation.caCategory,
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
