'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeDomain } from '../../caType.domain';
import { CaTypeService } from '../../caType.service';
import CaTypeCommonController from '../../caTypeCommonController';
import { CaTypeCorrectCdRelDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeCorrectCdRelDTO.model';
import { RelationTabInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTab.interface';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { CaTypeRelCorrectiveActionService } from './caTypeRelCorrectiveAction.service';
import { CaCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/caCodeFindForm/caCodeFindForm.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { CorrectiveActionCode } from 'src/sm_client/app/components/codeMaintenance/correctiveActionCode/correctiveActionCode.component';
@Component({
	selector: 'ca-type-rel-corrective-action',
	templateUrl: './catypeRelCorrectiveAction.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
		CaCodeFindFormComponent
    ],    
})
export class CaTypeRelCorrectiveAction extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
	RelationTabInterface<CaTypeCorrectCdRelDTO, CaTypeDomain, CaTypeRelCorrectiveActionService> {

	domain: CaTypeDomain;
	relationService: CaTypeRelCorrectiveActionService;
	selectedRelationIndex: number;
	selectedRelation: CaTypeCorrectCdRelDTO;
	selectedRelationOriginalData: CaTypeCorrectCdRelDTO;
	relationIsScreenReadOnly: boolean;
	isCreatingNewRelation: boolean;
	disableDeleteButton: boolean;
	selectMultipleRelation: boolean;
	gridData: CaTypeCorrectCdRelDTO[];
	gridHelper: GridHelper;
	gridConfig: TipGridConfig<CaTypeCorrectCdRelDTO>;
	gridContainer: string;
	gridContainerGenericName: string;
	parentScope: CaTypeRelCorrectiveAction;

	@ViewChild("caTypeRelCorrectCodeGrid") dataGrid: GridComponent;
	@ViewChild(CaCodeFindFormComponent, { static: false }) caCodeFindFormComponent: CaCodeFindFormComponent;
	userData: any;

	constructor(relationService: CaTypeRelCorrectiveActionService, caTypeDomain: CaTypeDomain,
		caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
		super("caTypeRelCorrectiveAction", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
		this.relationService = relationService;
		this.domain = caTypeDomain;
	}

	ngOnInit(): void {
		super.onInit();
		this.parentScope = this;
		this.gridData = [];
		this.selectedRelation = {};
		this.gridContainer = "caTypeRelCorrectiveAction";
		this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_CORRECTIVE_ACTION_GENERIC_NAME;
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
		this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
		this.loadGridData();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    setEditingAccess() {
        if (this.userData.menuAccessMap.CAtsCorrectActionRelations182 && this.userData.menuAccessMap.CAtsCorrectActionRelations182.accessType == 'E') {
			if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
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
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
			this.relationService.getRelationRecordList(params).subscribe(data => {
				if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeCorrectCdRelList != null) {
                        this.gridData = data.caTypeCorrectCdRelList;
                    } else {
                        this.gridData = [];
                    }
                }
			});
		}
	}

	getGridConfig() {
		let gridColumns = this.relationService.getGridColumns(this.vari[0]);
		let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeCorrectCdRelDTO,
			CaTypeDomain, CaTypeRelCorrectiveActionService>(this, gridColumns, this.domain);

		gridConfig.onCellClick = (e) => {
			if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
				this.disableDeleteButton = true;
				e.component.columnOption("correctCode", "allowEditing", false);
			} else {
				this.disableDeleteButton = false;
				e.component.columnOption("correctCode", "allowEditing", true);
			}
			if (this.domain.relationDataEdited == false) {
				if (e.data) {
					this.selectedRelationIndex = this.gridData.indexOf(e.data);
					e.component.selectRowsByIndexes([this.selectedRelationIndex]);
				}
				this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
			}
		};

		return gridConfig;
	}

	showFindFormEllipsis(data) {
		return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
	}

	onCorrectCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.correctCode = e.value.toUpperCase();
		this.domain.relationDataEdited = true;
	}

	openGridCorrectiveActionFindForm(index) {
		// TODO: Fix hlog usage - $log.info('openGridCorrectiveActionFindForm');
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
			if (this.caCodeFindFormComponent) {
				this.caCodeFindFormComponent.showFindForm(this.selectMultipleRelation, "CA");
			}
        }
	}

	caCodeClickOK(selectedRows) {
		if (this.selectMultipleRelation) {
			if (selectedRows && selectedRows.length > 0) {
				let exist = selectedRows.some(item => this.gridData.some(item2 => item2.correctCode == item.correctCode));
				if (exist) {
					let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_CA_REL;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					let self = this;
					selectedRows.forEach(function(element) {
						if (element.correctCode) {
							let params = {
								"caTypeCorrectCdRelRecord": {
									"caType":           self.domain.currentSelectedRecord.type,
									"correctCode":      element.correctCode,
									"origBusinessUnit": element.businessUnit,
									"businessUnit":     self.userData.businessUnit
								},
								"isNew": true
							};
	
							self.relationService.updateSaveRelationRecord(params).subscribe(data => {
								if (data.message) {
									let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
									self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
								} else {
									self.gridData.push(data.caTypeCorrectCdRelRecord);
								}
							});
						}
					});
				}
			}
		} else {
			if (selectedRows && selectedRows[0] && selectedRows[0].correctCode) {
				this.selectedRelation.correctCode = selectedRows[0].correctCode;
				this.selectedRelation.correctLongDesc = selectedRows[0].correctLongDesc;
				this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
				this.selectedRelation.businessUnit = this.userData.businessUnit;
				this.domain.relationDataEdited = true;
			}
		}

	}

	insertMultipleRelation() {
		this.selectMultipleRelation = true;
		if (this.caCodeFindFormComponent) {
			this.caCodeFindFormComponent.showFindForm(this.selectMultipleRelation);
		}
	}

	addRelation() {
		this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "caType":           this.domain.currentSelectedRecord.type,
            "correctCode":      null,
            "correctLongDesc":  null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
		let dataGrid = this.dataGrid.getGridInstance();
		dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
		this.openGridCorrectiveActionFindForm([this.selectedRelationIndex]);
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
            "caTypeCorrectCdRelRecord": this.selectedRelation,
            "isNew":                    this.isCreatingNewRelation
        };

		if (params.caTypeCorrectCdRelRecord.correctCode) {
			this.relationService.updateSaveRelationRecord(params).subscribe(data => {
				if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.caTypeCorrectCdRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
			});
		} else {
			let warningMessage = this.vari[0].ENTER_VALID_CORRECTIVE_CODE;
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
            "caType":       this.selectedRelation.caType,
            "correctCode":  this.selectedRelation.correctCode,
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
export class CaCodeFindFormModule {}
