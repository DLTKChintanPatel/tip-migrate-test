// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DmDepartmentToApprovalRelationFormViewService } from './dmDepartmentToApprovalRelationFormView.service';
import { DmDepartmentToApprovalRelationDomain } from '../dmDepartmentToApprovalRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { GDepartmentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentsRequestDTO.model';
import lodash from 'lodash';
import { GDepartmentToAprovalRelationsDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentToAprovalRelationsDetailsDTO.model';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { ReassigneeFindFormComponent } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import DataSource from 'devextreme/data/data_source';

@Component({
    selector: 'dm-department-to-approval-relation-form-view',
    templateUrl: './dmDepartmentToApprovalRelationFormView.html'
})
export class DmDepartmentToApprovalRelationFormView extends BaseComponentController implements OnInit, OnDestroy {
    dmDepartmentToApprovalRelationFormViewService: DmDepartmentToApprovalRelationFormViewService;
    dataService: DataService;
    domain: DmDepartmentToApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newDmDepartmentToApprovalRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    relationGridInfo: CodeMaintenanceGridInfo<GDepartmentToAprovalRelationsDetailsDTO> = {};
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    editorPrepared: boolean;
    gridConfig: any;
    oldData: any;
    insertMultiple: boolean;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    mapSource: DataSource<GDepartmentToAprovalRelationsDetailsDTO, GDepartmentToAprovalRelationsDetailsDTO>;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    relationData: GDepartmentToAprovalRelationsDetailsDTO[] & Promise<any[]>;
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    constructor(dmDepartmentToApprovalRelationFormViewService: DmDepartmentToApprovalRelationFormViewService, dataService: DataService,
        dmDepartmentToApprovalRelationDomain: DmDepartmentToApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("dmDepartmentToApprovalRelationFormView", dataService, uiRouter, dmDepartmentToApprovalRelationDomain, tipSharedService);

        this.dmDepartmentToApprovalRelationFormViewService = dmDepartmentToApprovalRelationFormViewService;
        this.domain = dmDepartmentToApprovalRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.relationGridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GRID_CONTAINER;
        this.relationGridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && this.objectIsNullOrEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber])) {
            this.loadData();
        } else {
            this.loadGridData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.relationGridInfo.gridHelper = new GridHelper(this.dataService, this.relationGridInfo.gridContainer, this.relationGridInfo.gridGenericName, this.dataGrid.getGridInstance());
        // this.relationGridInfo.gridDataSource  = new TipGridDataSource(
        //     this.domain.getOriginalRelationGridData.bind(this.domain),
        //     this.domain.getCurrentRaltionGridResults.bind(this.domain),
        //     this.domain.getCurrentSelectedRelation.bind(this.domain),
        //     this.domain.getCurrentSelectedRelationIndex.bind(this.domain),
        //     this.domain.setCurrentRelationGridResults.bind(this.domain),
        //     this.domain.setCurrentSelectedRelation.bind(this.domain),
        //     this.domain.setCurrentRelationIndex.bind(this.domain)
        // )
        this.relationGridInfo.gridConfig = this.getDmDeptToLoginRelGridConfig(this);
        return this.relationGridInfo;
    }

    loadData() {
        if (!this.objectIsNullOrEmpty(this.domain.currentSelectedRecord)) {
            let params : GDepartmentsRequestDTO = {
                "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.dmDepartmentToApprovalRelationFormViewService.getGDepartmentToApprovalList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = data.relationList ? data.relationList : [];
                   // this.domain.currentSelectedRelation = {};
                    this.loadGridData();
                }
            });
        }
    }

    loadGridData() {
        this.editorPrepared = false;
        this.domain.originalRelationGridData = [];
        this.domain.currentRelationGridResults = [];
        if (!this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && !this.objectIsNullOrEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber])) {
            this.domain.originalRelationGridData = lodash.cloneDeep(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber]);
        }
        this.mapSource = new DataSource({
            "store":    this.domain.originalRelationGridData.slice(),
            "paginate": false
        });
        let index = this.domain.originalRelationGridData.findIndex(row => row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup);
        this.domain.currentSelectedRelation = index > -1 ? this.domain.originalRelationGridData[index] : this.domain.originalRelationGridData[0];
        this.domain.currentSelectedRelation = this.domain.currentSelectedRelation ? this.domain.currentSelectedRelation : {};
    }

    changeSelectedRow() { 
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRelation], false);
        $log.info(this.domain.currentSelectedRelation);
     }


    getDmDeptToLoginRelGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.relationGridInfo.gridContainer);
        gridConfig.columns = this.dmDepartmentToApprovalRelationFormViewService.getRelationGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.isViewOnly(),
        };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.originalRelationGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRelation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.relationData = e.component.getSelectedRowsData();
                    if (this.relationData) {
                        this.domain.currentSelectedRelation = this.relationData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentRelationGridResults = (this.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then(function (items) {
                            $log.info('My filtered datasource', items);
                            this.domain.currentRelationGridResults = items;
                            if (!this.firstLoad) {
                                this.changeSelectedRow();
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let data = e.data;
                if (!this.domain.recordEdited) {
                    this.domain.currentSelectedRelation = data;
                    this.editorPrepared = false;
                }
                this.changeSelectedRow();
            }
        };

        // gridConfig.onEditingStart = (row) => {
        //     if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
        //         row.cancel = true;
        //     } else if (row.data.businessUnit != this.userData.businessUnit) {
        //         row.cancel = true;
        //     } else if (!this.editorPrepared) {
        //         this.editorPrepared = true;
        //         this.domain.currentSelectedRelation = row.data;
        //         lodash.forEach(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber],(relation) => {
        //             if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
        //                 this.oldData = lodash.cloneDeep(relation);
        //             }
        //         });
        //         this.changeSelectedRow();
        //         row.cancel = false;
        //     }
        // };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.asmntOrder = args.value;
                    this.domain.recordEdited = true;
                    this.refreshDataGrid();
                };
            } else if (e.dataField == "approvals") {
                e.editorOptions.onValueChanged = (args) => {
                    let row = e.row;
                    if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                        setTimeout(() => {
                            e.row.data.approvals = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else if (row.data.businessUnit != this.userData.businessUnit) {
                        setTimeout(() => {
                            e.row.data.approvals = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else {
                        this.domain.currentSelectedRelation = row.data;
                        lodash.forEach(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber],(relation) => {
                            if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                                this.oldData =lodash.cloneDeep(relation);
                            }
                        });
                        e.row.data.approvals = args.value ? 'T' : 'F';
                        this.domain.recordEdited = true;
                        this.refreshDataGrid();
                    }
                };
            } else if (e.dataField == "notification") {
                e.editorOptions.onValueChanged = (args) => {
                    let row = e.row;
                    if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                        setTimeout(() => {
                            e.row.data.notification = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else if (row.data.businessUnit != this.userData.businessUnit) {
                        setTimeout(() => {
                            e.row.data.notification = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else {
                        this.domain.currentSelectedRelation = row.data;
                        lodash.forEach(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber],(relation) => {
                            if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                                this.oldData =lodash.cloneDeep(relation);
                            }
                        });
                        e.row.data.notification = args.value ? 'T' : 'F';
                        this.domain.recordEdited = true;
                        this.refreshDataGrid();
                    }
                };
            }
        };

        // gridConfig.onCellClick = (row) => {
            
        //     this.domain.currentSelectedRelation = row.data;
        //     this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(relation => {
        //         if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
        //             this.oldData = lodash.cloneDeep(relation);
        //         }
        //     });
        //     this.changeSelectedRow();
        // };
        gridConfig.onRowUpdated = (e) => {
            this.domain.recordEdited = true;
        };

        gridConfig.stateStoring = this.relationGridInfo.gridHelper.initGridStateStoring(this.domain.getRelationGridSetting());
        gridConfig.toolbar = this.relationGridInfo.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    refreshDataGrid() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
    }

    canInsert() {
        return !this.domain.isViewOnly() && !this.domain.recordEdited && !this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canDelete() {
        return !this.domain.isViewOnly() && !this.domain.recordEdited && !this.objectIsNullOrEmpty(this.domain.currentSelectedRelation) && !this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return this.domain.recordEdited;
    }

    openInsertMultiple() {
        $log.info("openInsertMultiple");
        this.insertMultiple = true;
        this.reassignFindForm
        .loadComponent()
        .then(element => {
            element.showPersonApprovalFindForm(this.insertMultiple);
        });
    }

    approverFindFormGridClickOK(data) {
        if (this.insertMultiple) {
            this.insertMultiple = false;
            this.approvalGroupInsertMultiple(data);
        } else {
            this.domain.currentSelectedRelation.approvalGroup = data[0].approver;
            this.domain.currentSelectedRelation.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
        }
    }

    openFindForm(rowIndex) {
        $log.info("openFindForm: ", rowIndex);
        if (!this.domain.recordEdited || this.domain.currentSelectedRelation == this.domain.currentRelationGridResults[rowIndex]) {
            this.insertMultiple = false;
            $log.info("insertMultiple: ", this.insertMultiple);
            this.reassignFindForm
            .loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(this.insertMultiple);
            });
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[rowIndex];
            lodash.forEach(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber],(relation) => {
                if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                    this.oldData =lodash.cloneDeep(relation);
                }
            });
            this.changeSelectedRow();
        }
    }

    approvalGroupInsertMultiple(approvalGroupList) {
        approvalGroupList = approvalGroupList.map(row => {
            row.approvalGroup = row.approver;
            row.origBusinessUnit = row.businessUnit;
            row.deptNumber = this.domain.currentSelectedRecord.deptNumber;
            row.businessUnit = this.userData.businessUnit;
            row.approvals = 'T';
            row.notification = 'T';
            return row;
        });
        let params = {
            "relationList": approvalGroupList,
            "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
            "isNew":        true,
            "businessUnit": this.userData.businessUnit
        };
        this.dmDepartmentToApprovalRelationFormViewService.updateGDepartmentToApprovalList(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                this.checkForWarnings(data);
                if (data.relationList && data.relationList.length) {
                    this.domain.currentSelectedRelation = data.relationList[0];
                    data.relationList.forEach(relation => {
                        this.domain.currentRelationGridResults.push(relation);
                        this.domain.originalRelationGridData.push(relation);
                    });
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = lodash.cloneDeep(this.domain.originalRelationGridData);
                }
                this.mapSource = new DataSource({
                    "store":    this.domain.originalRelationGridData.slice(),
                    "paginate": false
                });
                this.domain.clearFlags();
                this.changeSelectedRow();
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }
    showWarningMessage(message: any) {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    checkForWarnings(data) {
        if (data.duplicateRecord) {
            this.showWarningMessage('A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER');
            return false;
        }
        if (data.invalidRecord) {
            this.showWarningMessage('PLEASE_ENTER_A_VALID_PERSON_OR_APPROVAL_GROUP_BEFORE_CONTINUING');
            return false;
        }
        return true;
    }

    createNewRelation() {
        let newRecord = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "approvals":        'T',
            "notification":     'T',
        };
        this.domain.originalRelationGridData.push(newRecord);
        this.domain.currentRelationGridResults.push(newRecord);
        this.domain.currentSelectedRelation = newRecord;
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.mapSource = new DataSource({
            "store":    this.domain.originalRelationGridData.slice(),
            "paginate": false
        });
        this.changeSelectedRow();
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
        dataGrid.selectRowsByIndexes([this.domain.currentRelationGridResults.length - 1]);
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "gdepartmentToAprovalsPk": this.domain.currentSelectedRelation.gdepartmentToAprovalsPk,
            "businessUnit":            this.userData.businessUnit
        };
        let gdepartmentToAprovalsPk = this.domain.currentSelectedRelation.gdepartmentToAprovalsPk;
        this.dmDepartmentToApprovalRelationFormViewService.deleteGDeptToApprovalRecord(params).subscribe(data => {
            if (!data.success && data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentRelationGridResults = this.domain.currentRelationGridResults.filter(row => row.gdepartmentToAprovalsPk != gdepartmentToAprovalsPk);
                this.domain.originalRelationGridData = this.domain.originalRelationGridData.filter(row => row.gdepartmentToAprovalsPk != gdepartmentToAprovalsPk);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = lodash.cloneDeep(this.domain.originalRelationGridData);
                this.cancelChanges();
            }
        });
    }

    cancelChanges() {
        if (this.domain.newRecord) {
            this.domain.currentSelectedRelation = {};
        } else {
            this.domain.currentSelectedRelation =lodash.cloneDeep(this.oldData);
        }
        this.editorPrepared = false;
        this.domain.clearFlags();
        this.loadGridData();
    }

    saveChanges() {
        let params = {
            "relationList": [ this.domain.currentSelectedRelation ],
            "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
            "isNew":        this.domain.newRecord ? true : false,
            "businessUnit": this.userData.businessUnit
        };

        this.dmDepartmentToApprovalRelationFormViewService.updateGDepartmentToApprovalList(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                if (this.checkForWarnings(data) && data.relationList && data.relationList.length) {
                    this.domain.currentSelectedRelation = data.relationList[0];
                    this.domain.currentRelationGridResults.forEach((row, i) => {
                        if (row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup) {
                            this.domain.currentRelationGridResults[i] = this.domain.currentSelectedRelation;
                        }
                    });
                    this.domain.originalRelationGridData.forEach((row, i) => {
                        if (row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup) {
                            this.domain.originalRelationGridData[i] = this.domain.currentSelectedRelation;
                        }
                    });

                    if (params.isNew == true) {
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].push(lodash.cloneDeep(data.relationList[0]));
                    } else {
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach((row, i) => {
                            if (row.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber][i] =lodash.cloneDeep(data.relationList[0]);
                            }
                        });
                    }
                    this.mapSource = new DataSource({
                        "store":    this.domain.originalRelationGridData.slice(),
                        "paginate": false
                    });
                    this.domain.clearFlags();
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([0]);
                }
            }
        });
    }

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (this.objectIsNullOrEmpty(record) && !this.domain.isNewRecord());
        this.loadData();
    }

    onApprovalGroupValueChanged(e: ValueChangedEvent,options) {
		options.data.approvalGroup = e.value;
        this.domain.currentSelectedRelation.approvalGroup = lodash.cloneDeep(options.data.approvalGroup);
        this.domain.recordEdited = true;
        //this.targetInput = options.data;
	}
} 

