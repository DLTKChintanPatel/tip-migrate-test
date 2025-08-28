// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeRelApprovalGroupService } from './caTypeRelApprovalGroup.service';
import { CaTypeDomain } from '../../caType.domain';
import { CaTypeService } from '../../caType.service';
import CaTypeCommonController from '../../caTypeCommonController';
import { CaTypeApprGroupRelDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeApprGroupRelDTO.model';
import { RelationTabInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTab.interface';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';

@Component({
	selector: 'ca-type-rel-approval-group',
	templateUrl: './catypeRelApprovalGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        ReassigneeFindFormComponent,
        LocationFindFormComponent
    ],    
})
export class CaTypeRelApprovalGroup extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
	RelationTabInterface<CaTypeApprGroupRelDTO, CaTypeDomain, CaTypeRelApprovalGroupService> {

	domain: CaTypeDomain;
	relationService: CaTypeRelApprovalGroupService;
	fromModule: string;
	selectedRelationIndex: number;
	selectedRelation: CaTypeApprGroupRelDTO;
	selectedRelationOriginalData: CaTypeApprGroupRelDTO;
	relationIsScreenReadOnly: boolean;
	isCreatingNewRelation: boolean;
	disableDeleteButton: boolean;
	selectMultipleRelation: boolean;
	gridData: CaTypeApprGroupRelDTO[];
	gridHelper: GridHelper;
	gridConfig: TipGridConfig<CaTypeApprGroupRelDTO>;
	gridContainer: string;
	gridContainerGenericName: string;
	isAddingApprovalGroupRelation: boolean;
	parentScope: CaTypeRelApprovalGroup;

	@ViewChild("caTypeRelApprovalGroupGrid") dataGrid: GridComponent;
	@ViewChild(LocationFindFormComponent) locationFindForm: LocationFindFormComponent;
	@ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;
	userData: any;

	constructor(relationService: CaTypeRelApprovalGroupService, caTypeDomain: CaTypeDomain,
		caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService) {
		super("caTypeRelApprovalGroup", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.relationService = relationService;
        this.domain = caTypeDomain;
	}

	ngOnInit(): void {
		super.onInit();
		this.parentScope = this;
		this.fromModule = "CA_APPROVALS_NO_DEFAULT";
		this.gridData = [];
		this.selectedRelation = {};
		this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
		this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
		this.selectedRelationIndex = 0;
		this.isCreatingNewRelation = false;
		this.domain.relationDataEdited = false;
		this.isAddingApprovalGroupRelation = true;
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
		this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
		this.loadGridData();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	setEditingAccess() {
		if (this.userData?.menuAccessMap?.CAtsApprovalGroupRelations182 && this.userData.menuAccessMap.CAtsApprovalGroupRelations182.accessType == 'E') {
			if (this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit 
				|| this.userData.businessUnit != this.userData.masterBusinessUnit)) {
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
					if (data.caTypeApprGroupRelList != null) {
						this.gridData = data.caTypeApprGroupRelList;
					} else {
						this.gridData = [];
					}
				}
			});
		}
	}

	getGridConfig() {
		let gridColumns = this.relationService.getGridColumns(this.vari[0]);
		if (this.domain.currentSelectedRecord.enableApprovalRelation != "T") {
			let locationCodeColumnIndex = gridColumns.findIndex(item => item["dataField"] == 'locateCode');
			if (locationCodeColumnIndex != -1) {
				gridColumns.splice(locationCodeColumnIndex, 1);
			}
		}
		let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeApprGroupRelDTO,
			CaTypeDomain, CaTypeRelApprovalGroupService>(this, gridColumns, this.domain);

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
					// TODO: Fix hlog usage - $log.info('onValueChanged', args);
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

	onGroupIdValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.groupId = e.value.toUpperCase();
		this.domain.relationDataEdited = true;
	}

	onLocateCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.locateCode = e.value.toUpperCase();
		this.domain.relationDataEdited = true;
	}

	openLocationCodeFindForm(index) {
		if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
			this.locationFindForm.showFindForm();
		}
	}

	locationFindFormGridClickOK(selectedRows) {
		if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
			this.selectedRelation.locateCode = selectedRows[0].locateCode;
			this.domain.relationDataEdited = true;
		}
	}

	openGridApprovalGroupFindForm(index) {
		this.selectMultipleRelation = false;
		this.isAddingApprovalGroupRelation = true;
		if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
			this.reassigneeFindForm.showPersonApprovalFindForm(this.selectMultipleRelation);
		}
	}

	insertMultipleRelation() {
		this.selectMultipleRelation = true;
		this.isAddingApprovalGroupRelation = true;
		this.reassigneeFindForm.showPersonApprovalFindForm(this.selectMultipleRelation);
	}

	approvalGroupFindFormGridClickOK(selectedRows) {
		if (this.selectMultipleRelation) {
			if (selectedRows && selectedRows.length > 0) {
				let exist = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
				if (exist) {
					this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL"), this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					selectedRows.forEach((element) => {
						if (element.apprGrp) {
							let params = {
								"caTypeApprGroupRelRecord": {
									"caType": this.domain.currentSelectedRecord.type,
									"groupId": element.apprGrp,
									"origBusinessUnit": element.businessUnit,
									"businessUnit": this.userData.businessUnit
								},
								"isNew": true
							};
							this.relationService.updateSaveRelationRecord(params).subscribe(data => {
								if (data.message) {
									let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
									this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								} else {
									this.gridData.push(data.caTypeApprGroupRelRecord);
								}
							});
						}
					});
				}
			}
		} else {
			if (selectedRows && selectedRows[0] && selectedRows[0].apprGrp) {
				this.selectedRelation.groupId = selectedRows[0].apprGrp;
				this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
				this.selectedRelation.groupDesc = selectedRows[0].description;
				this.domain.relationDataEdited = true;
				this.dataGrid.getGridInstance().refresh();
			}
		}
	}

	addRelation() {
		this.isCreatingNewRelation = true;
		this.domain.relationDataEdited = true;
		let newRelation = {
			"caType": this.domain.currentSelectedRecord.type,
			"groupId": null,
			"asmntOrder": null,
			"groupDesc": null,
			"locateCode": null,
			"dateModifiedText": null,
			"whoModified": null,
			"origBusinessUnit": this.userData.businessUnit,
			"businessUnit": this.userData.businessUnit
		};
		this.gridData.push(newRelation);
		this.selectedRelation = newRelation;
		this.selectedRelationIndex = this.gridData.length - 1;
		let dataGrid = this.dataGrid.getGridInstance();
		dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
		this.openGridApprovalGroupFindForm([this.selectedRelationIndex]);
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
			"caTypeApprGroupRelRecord": this.selectedRelation,
			"isNew":                    this.isCreatingNewRelation
		};
		if (params.caTypeApprGroupRelRecord.groupId) {
			this.relationService.updateSaveRelationRecord(params).subscribe(data => {
				if (data.message) {
					this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let index = this.gridData.indexOf(this.selectedRelation);
					if (index != -1) {
						this.gridData[index] = data.caTypeApprGroupRelRecord;
					}
					this.isCreatingNewRelation = false;
					this.domain.relationDataEdited = false;
				}
			});
		} else {
			this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_GROUP_ID"), this.enums.MESSAGE_DIALOG_BOX.OK);
		}
	}

	openDeleteRelationConfirmation() {
		this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
			if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
				this.deleteRelation();
			}
		});
	}

	deleteRelation() {
		let params = {
			"caType": this.selectedRelation.caType,
			"groupId": this.selectedRelation.groupId,
			"businessUnit": this.selectedRelation.businessUnit
		};
		this.relationService.deleteRelationRecord(params).subscribe(data => {
			if (data.message) {
				this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
export class LocationFindFormModule {}
