import { CaLineItem } from './../correctiveActionCommon.controller';
import { ExtendedCaRecord } from './../correctiveAction.domain';
import { AfterViewInit, Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import { Ca6mPopUpService } from './ca6mPopUp.service';
import { Ca6MPopupDataDTO } from 'src/sm_client/app/common/dataservice/dto/ca6MPopupDataDTO.model';
import { CaClsLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caClsLetterRequestDTO.model';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { Ca6MPopupDTO } from 'src/sm_client/app/common/dataservice/dto/ca6MPopupDTO.model';
import { Ca6MPopup } from 'src/sm_client/app/common/dataservice/domain/ca6MPopup.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'tip-ca6m-popup',
    templateUrl: './ca6mPopUp.html',
    standalone: true,
    imports: [TipTreeListComponent, FormsModule, CommonModule],
    
})
export class Ca6mPopUpComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
	@Output() onOkClicked = new EventEmitter<void>();

    angularDataService: AngularDataService;
    userData: any;
    vari: any[];
    enums: Enums;
    name: string;
    ca6mPopUpGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ca6mPopUpAddCodesGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ca6mPopupGridData: Ca6MPopupDTO[];
    lookupKeys: number[];
    ca6mPopupCodes: Ca6MPopupDTO[];
    ca6mPopupData: Ca6MPopup;
    isStatusViewOnly: boolean;
    selectedRowKeys: number[];
    expandRowKey: number[];
    ca6mPopupAddCodesGridData: Ca6MPopupDTO[];
    recordEdited: boolean;
    saveDataDisable: boolean;
    addCauseSelectedRows: Ca6MPopupDTO[];
    selectedRows: Ca6MPopupDTO[];
    addCodeData: Ca6MPopupDTO;
    codeTypeOptions: Ca6MPopupDTO[];
    primaryCauseList: { value: number; label: string; }[];
    secondaryCauseList: { value: number; label: string; }[];
    tertiaryCauseList: { value: number; label: string; }[];
    ca6mPopUpGridConfig: TipTreeListConfig<Ca6MPopupDTO>;
    ca6mPopUpAddCodesGridConfig: TipTreeListConfig<Ca6MPopupDTO>;
    screenIsViewOnly: boolean = false;   
    caRecord: ExtendedCaRecord;
    caLineItem: CaLineItem;
    
    @ViewChild('ca6mPopUpGridTree') popUpGridTreeListComponent: TipTreeListComponent;   
    @ViewChild('ca6mPopUpAddCodesGridTree') popUpAddCodesGridTreeListComponent: TipTreeListComponent;   
    
    constructor(public ca6mPopUpService: Ca6mPopUpService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'ca6mPopUp';

        this.enums = new Enums();
        this.ca6mPopUpGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA6M_POPUP_GRID_CONTAINER;
        this.ca6mPopUpAddCodesGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA6M_POPUP_ADD_CODES_GRID_CONTAINER;
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.initialize();
    }
    
    ngAfterViewInit(): void {
        this.ca6mPopUpGridConfig = this.getCa6mPopUpGridConfig();
    }

    initialize() {
        this.ca6mPopupGridData = [];
        this.ca6mPopupData = {};
        this.ca6mPopupCodes = [];
        this.selectedRows = [];
        this.primaryCauseList = [];
        this.secondaryCauseList = [];
        this.tertiaryCauseList = [];
        this.recordEdited = false;
        this.saveDataDisable = true;
    }

    getCa6mPopUpGridConfig() {
        let treeListConfig = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.ca6mPopUpService.getCa6mPopUpGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.onContentReady = (e) => {
            let treeList = this.popUpGridTreeListComponent.getTreeListInstance();
            treeList.option('selection.mode', 'single');
            if (this.selectedRowKeys && this.selectedRowKeys.length > 0) {
                if (this.expandRowKey && this.expandRowKey.length > 0) {
                    this.expandRowKey.forEach(key => e.component.expandRow(key));
                    this.expandRowKey = [];
                }
                e.component.selectRows(this.selectedRowKeys, false);
                this.selectedRows = e.component.getSelectedRowsData();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            this.selectedRows = event.selectedRowsData;
            this.selectedRowKeys = [];
            this.selectedRows.forEach(record => this.selectedRowKeys.push(record.gDllCodesPk));
        };
        return treeListConfig;
    }

    getCa6mPopUpAddCodesGridConfig() {
        let treeListConfig = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.ca6mPopUpService.getCa6mPopUpGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.onContentReady = (e) => {
            let treeList = this.popUpAddCodesGridTreeListComponent.getTreeListInstance();
            treeList.option('selection.mode', 'single');
            if (this.ca6mPopupAddCodesGridData && this.ca6mPopupAddCodesGridData.length > 0) {
                e.component.selectRows([ this.ca6mPopupAddCodesGridData[0].gDllCodesPk ], false);
                e.component.expandRow(this.ca6mPopupAddCodesGridData[0].gDllCodesPk);
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            this.addCauseSelectedRows = event.selectedRowsData;
        };
        return treeListConfig;
    }

    clickCa6mPopUpOkFunction() {
        let params: Ca6MPopupDataDTO = {
            "ca6MPopupCodes": this.ca6mPopupCodes,
            "ca6MPopupData":  this.ca6mPopupData
        };
        this.ca6mPopUpService.saveCa6MPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
				this.onOkClicked.emit();
                hideModal('#ca6mPopUpForm');
            }
        });
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params: CaClsLetterRequestDTO = {
            "casn":         this.caRecord.casn,
            "businessUnit": this.caRecord.businessUnit
        };
        if (this.caLineItem) {
            params.caLetter = this.caLineItem.caLetter;
        } else {
            params.caLetter = " ";
        }
        this.ca6mPopUpService.getCa6MPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.ca6mPopupCodes = data.ca6MPopupCodes;
                this.populatePopupGridData();
                this.ca6mPopupData = data.ca6MPopupData;
                if (this.ca6mPopupData == null) {
                    this.ca6mPopupData = {
                        "casn":           this.caRecord.casn,
                        "businessUnit":   this.caRecord.businessUnit,
                        "primaryCause":   0,
                        "secondaryCause": 0,
                        "tertiaryCause":  0
                    };
                    if (this.caLineItem) {
                        this.ca6mPopupData.caLetter = this.caLineItem.caLetter;
                    } else {
                        this.ca6mPopupData.caLetter = " ";
                    }
                }
                this.setupCauseSelections();
            }
        });
    }

    populatePopupGridData(toBeSelected?: number) {
        this.ca6mPopupGridData = [];
        let gridCodes = this.ca6mPopupCodes.filter(allCodes => allCodes.selected == "T");
        gridCodes.forEach(item => {
            this.ca6mPopupGridData.push(item);
        });
        if (toBeSelected) {
            this.selectedRowKeys = [];
            this.selectedRowKeys.push(toBeSelected);
            let selectedRecord = this.ca6mPopupGridData.find(record => record.gDllCodesPk == toBeSelected);
            if (selectedRecord && selectedRecord.parentPk != 0) {
                this.expandRowKey = [];
                this.findRowKeyToExpand(selectedRecord);
            }
        }
    }

    findRowKeyToExpand(currentRow: Ca6MPopupDTO) {
        if (currentRow.parentPk == 0) {
            this.expandRowKey.push(currentRow.gDllCodesPk);
        } else {
            let previousRow = this.ca6mPopupGridData.find(record => record.gDllCodesPk == currentRow.parentPk);
            this.expandRowKey.push(previousRow.gDllCodesPk);
            this.findRowKeyToExpand(previousRow);
        }
    }

    setupCauseSelections() {
        this.primaryCauseList = [ { "value": 0, "label": "" } ];
        this.secondaryCauseList = [ { "value": 0, "label": "" } ];
        this.tertiaryCauseList = [ { "value": 0, "label": "" } ];

        this.ca6mPopupGridData.forEach(item => {
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.secondaryCause && item.gDllCodesPk != this.ca6mPopupData.tertiaryCause) {
                this.primaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.primaryCause && item.gDllCodesPk != this.ca6mPopupData.tertiaryCause) {
                this.secondaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.primaryCause && item.gDllCodesPk != this.ca6mPopupData.secondaryCause) {
                this.tertiaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
        });
    }

    dataModified() {
        this.recordEdited = true;
        this.saveDataDisable = false;
        this.ca6mPopupData.whoModified = this.userData.loginId;
        this.setupCauseSelections();
    }

    addCause() {
        this.addCodeData = null;
        this.codeTypeOptions = [];
        this.lookupKeys = [];
        this.addCauseSelectedRows = null;
        let parentRecords = this.ca6mPopupCodes.filter(parentRecord => parentRecord.parentPk == 0 && parentRecord.rStatus == "A");
        parentRecords.forEach(item => {
            this.codeTypeOptions.push(item);
        });
        showModal('#addCa6MCauseModalCodeTypeSelect');
    }

    addCauseCodeNextClick() {
        if (this.addCodeData == null) {
            this.showWarningMessage("SELECT_A_RECORD");
        } else {
            this.addCauseSelectedRows = [];
            this.ca6mPopUpAddCodesGridConfig = this.getCa6mPopUpAddCodesGridConfig();
            this.ca6mPopupAddCodesGridData = [];
            this.ca6mPopupAddCodesGridData.push(this.addCodeData);
            this.lookupKeys.push(this.addCodeData.gDllCodesPk);
            this.getAddCodesGridData(this.lookupKeys);
            hideModal('#addCa6MCauseModalCodeTypeSelect');
            showModal('#addCa6MCauseModalCodeTreeView');
        }
    }

    addCauseOkClick() {
        let dataGrid = this.popUpAddCodesGridTreeListComponent.getTreeListInstance();
        let selectedCauseRows: Ca6MPopupDTO[] = dataGrid.getSelectedRowsData();
        if (selectedCauseRows == null || selectedCauseRows.length == 0) {
            this.showWarningMessage("SELECT_A_RECORD");
        } else {
            selectedCauseRows[0].selected = "T";
            selectedCauseRows[0].updated = "A";
            this.updateSelectedRecords(selectedCauseRows[0].parentPk);
            hideModal('#addCa6MCauseModalCodeTreeView');
            this.populatePopupGridData(selectedCauseRows[0].gDllCodesPk);
            this.dataModified();
        }
    }

    updateSelectedRecords(lookupKey: number) {
        if (lookupKey != null && lookupKey != 0) {
            let parentRecord = this.ca6mPopupCodes.filter(parentRecord => parentRecord.gDllCodesPk == lookupKey);
            parentRecord[0].selected = "T";
            parentRecord[0].updated = "A";
            this.updateSelectedRecords(parentRecord[0].parentPk);
        }
    }

    getAddCodesGridData(lookupKeyList: number[]) {
        this.lookupKeys = [];
        lookupKeyList.forEach(item => {
            let childRecords = this.ca6mPopupCodes.filter(childRecord => childRecord.parentPk == item);
            childRecords.forEach(child => {
                this.lookupKeys.push(child.gDllCodesPk);
                this.ca6mPopupAddCodesGridData.push(child);
            });
        });
        if (this.lookupKeys.length > 0) {
            this.getAddCodesGridData(this.lookupKeys);
        }
    }

    removeCause() {
        this.lookupKeys = [];
        this.lookupKeys.push(this.selectedRows[0].gDllCodesPk);
        this.selectedRows[0].selected = "F";
        this.selectedRows[0].updated = "D";

        if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.primaryCause) {
            this.ca6mPopupData.primaryCause = 0;
        } else if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.secondaryCause) {
            this.ca6mPopupData.secondaryCause = 0;
        } else if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.tertiaryCause) {
            this.ca6mPopupData.tertiaryCause = 0;
        }

        this.updateRemovedRecords(this.lookupKeys);
        this.populatePopupGridData();
        this.dataModified();
    }

    updateRemovedRecords(lookupKeyList: number[]) {
        this.lookupKeys = [];
        lookupKeyList.forEach(item => {
            let childRecords = this.ca6mPopupCodes.filter(childRecord => childRecord.parentPk == item);
            childRecords.forEach(child => {
                this.lookupKeys.push(child.gDllCodesPk);
                child.selected = "F";
                child.updated = "D";
                if (child.gDllCodesPk == this.ca6mPopupData.primaryCause) {
                    this.ca6mPopupData.primaryCause = 0;
                } else if (child.gDllCodesPk == this.ca6mPopupData.secondaryCause) {
                    this.ca6mPopupData.secondaryCause = 0;
                } else if (child.gDllCodesPk == this.ca6mPopupData.tertiaryCause) {
                    this.ca6mPopupData.tertiaryCause = 0;
                }
            });
        });
        if (this.lookupKeys.length > 0) {
            this.updateRemovedRecords(this.lookupKeys);
        }
    }

    openCa6mPopUp(params: {isStatusViewOnly: boolean, caRecord: ExtendedCaRecord, caLineItem?: CaLineItem}) {
        this.isStatusViewOnly = params.isStatusViewOnly;
        this.caRecord = params.caRecord;
        this.caLineItem = params.caLineItem;
        this.getPopupData();

        setTimeout(() => {
            showModal('#ca6mPopUpForm');
        }, 0);
    }
}
