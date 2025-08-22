// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmJobToSkillRelationService } from './tmJobToSkillRelation.service';
import { TmJobToSkillDomain } from '../tmJobToSkill.domain';
// TODO: Fix hlog import - import $log from "hlog";
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GetJobCodeToSkillRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getJobCodeToSkillRelRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import DataSource from 'devextreme/data/data_source';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TmJobCodeToSkillLevelRelationDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/tmJobCodeToSkillLevelRelationDetailsDTO.model';
import { SaveJobCodeToSkillRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveJobCodeToSkillRelRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'tm-job-to-skill-form-view',
    templateUrl: './tmJobToSkillRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class TmJobToSkillRelation extends BaseComponentController implements OnInit, OnDestroy {
    tmJobToSkillRelationService: TmJobToSkillRelationService;
    angularDataService: AngularDataService;
    domain: TmJobToSkillDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    tmJobToSkillRelationGridContainer: string;
    tmJobToSkillRelationGenericName: string;
    tmJobToSkillRelationGridHelper: GridHelper;
    oldData: TmJobCodeToSkillLevelRelationDetailsDTO;
    editorPrepared: boolean;
    tmJobToSkillRelationListData: TmJobCodeToSkillLevelRelationDetailsDTO[];
    tmJobToSkillRelationGridConfig: TipGridConfig<GetJobCodeToSkillRelRequestDTO>;;
    recordUpdated: boolean;
    targetInput: TmJobCodeToSkillLevelRelationDetailsDTO;
    mapSource: DataSource<TmJobCodeToSkillLevelRelationDetailsDTO, TmJobCodeToSkillLevelRelationDetailsDTO>;
    tmJobToSkillRowData: TmJobCodeToSkillLevelRelationDetailsDTO[] & Promise<any[]>;
    moduleType: string;
    multipleRecordsInsert: boolean;

    constructor(tmJobToSkillRelationService: TmJobToSkillRelationService,
        tmJobToSkillDomain: TmJobToSkillDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tmJobToSkillRelation", tipSharedService.angularDataService, navigationService, tmJobToSkillDomain, tipSharedService);

        this.tmJobToSkillRelationService = tmJobToSkillRelationService;
        this.domain = tmJobToSkillDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.moduleType = "TM";

        this.tmJobToSkillRelationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TO_SKILL_RELATION_GRID_CONTAINER;
        this.tmJobToSkillRelationGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TO_SKILL_RELATION_GRID_GENERIC_NAME;
        this.oldData = {};
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && this.objectIsNullOrEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode])) {
            this.loadData();
        } else {
            this.loadGridData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.tmJobToSkillRelationGridConfig = this.getTmJobToSkillRelGridConfig();
        this.tmJobToSkillRelationGridHelper = new GridHelper(this.angularDataService, this.tmJobToSkillRelationGridContainer, 
                this.tmJobToSkillRelationGenericName, this.dataGrid.getGridInstance());
    }

    validationCheck() {
        if (this.domain.currentSelectedRelation.skillLevel == "" || !this.domain.currentSelectedRelation.skillLevel) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_SKILL_LEVEL_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveChanges() {
        let promise = new Promise((resolve) => {
            if (!this.recordUpdated) {
                setTimeout(() => {
                    this.domain.currentSelectedRelation.skillLevel = this.targetInput.skillLevel;
                    resolve('');
                }, 10);
            } else {
                resolve('');
            }
        });
        promise.then(() => {
            if (this.validationCheck()) {
                return;
            }
            this.domain.currentSelectedRelation.skillLevel = this.domain.currentSelectedRelation.skillLevel.toUpperCase();
            let params : SaveJobCodeToSkillRelRequestDTO = {
                "jobCodeToSkillRelationList": [ this.domain.currentSelectedRelation ],
                "jobCode":                    this.domain.currentSelectedRecord.jobCode,
                "isDeleting":                 false,
                "isNew":                      this.domain.newRecord ? true : false,
                "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":                   this.domain.usingChildren
            };

            this.tmJobToSkillRelationService.updateSaveTmJobCodeToSkillRelation(params).subscribe(data => {
                if (data.message) {
                    let message = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.duplicateEntry) {
                        this.messageDialogBoxService.show(this.getVariMessage('A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST'), MESSAGE_DIALOG_BOX.OK);
                    } else if (data.jobCodeToSkillRelationList && data.jobCodeToSkillRelationList.length) {
                        this.domain.currentSelectedRelation = data.jobCodeToSkillRelationList[0];
                        this.domain.currentTmJobToSkillRelationGridResults.forEach((row, i) => {
                            if (row.skillLevel == this.domain.currentSelectedRelation.skillLevel) {
                                this.domain.currentTmJobToSkillRelationGridResults[i] = this.domain.currentSelectedRelation;
                            }
                        });
                        this.tmJobToSkillRelationListData.forEach((row, i) => {
                            if (row.skillLevel == this.domain.currentSelectedRelation.skillLevel) {
                                this.tmJobToSkillRelationListData[i] = this.domain.currentSelectedRelation;
                            }
                        });

                        if (params.isNew == true) {
                            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].push(lodash.cloneDeep(data.jobCodeToSkillRelationList[0]));
                        } else {
                            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach((row, i) => {
                                if (row.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                                    this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode][i] = lodash.cloneDeep(data.jobCodeToSkillRelationList[0]);
                                }
                            });
                        }
                        this.mapSource = new DataSource({
                            "store":    this.tmJobToSkillRelationListData.slice(),
                            "paginate": false
                        });
                        this.domain.newRecord = false;
                        this.editorPrepared = false;
                        this.domain.recordEdited = false;
                        this.changeSelectedRow();
                        // let dataGrid = this.dataGrid.getGridInstance();
                        // dataGrid.selectRowsByIndexes([0]);
                    }
                }
            });
        });
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (this.objectIsNullOrEmpty(record) && !this.domain.isNewRecord());
        this.loadData();
    }

    loadData() {
        if (isObjectNullOrEmpty(this.domain.currentSelectedRecord)) {
            return;
        }
        let params : GetJobCodeToSkillRelRequestDTO = {
            "jobCode":      this.domain.currentSelectedRecord.jobCode,
            "businessUnit": (this.userData.businessUnit == this.userData.masterBusinessUnit && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit) ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.tmJobToSkillRelationService.getTmJobCodeToSkillRelationList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = data.jobCodeToSkillRelationList ? data.jobCodeToSkillRelationList : [];
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.editorPrepared = false;
        this.tmJobToSkillRelationListData = [];
        if (isObjectNullOrEmpty(this.domain.currentSelectedRecord)) {
            return;
        }
        if (!this.objectIsNullOrEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode])) {
            this.tmJobToSkillRelationListData = lodash.cloneDeep(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode]);
        }
        this.mapSource = new DataSource({
            "store":    this.tmJobToSkillRelationListData.slice(),
            "paginate": false
        });
        let index = this.tmJobToSkillRelationListData.findIndex(row => row.skillLevel == this.domain.currentSelectedRelation.skillLevel);
        this.domain.currentSelectedRelation = index > -1 ? this.tmJobToSkillRelationListData[index] : this.tmJobToSkillRelationListData[0];
        this.domain.currentSelectedRelation = this.domain.currentSelectedRelation ? this.domain.currentSelectedRelation : {};
        this.tmJobToSkillRelationGridConfig = this.getTmJobToSkillRelGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRelation], false);
    }

    getTmJobToSkillRelGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmJobToSkillRelationGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmJobToSkillRelationService.getListGridColumns(this.vari[0]);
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
            "allowUpdating": !this.domain.screenReadOnly,
        };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.tmJobToSkillRelationListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRelation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.tmJobToSkillRowData = e.component.getSelectedRowsData();
                    if (this.tmJobToSkillRowData) {
                        this.domain.currentSelectedRelation = this.tmJobToSkillRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentTmJobToSkillRelationGridResults = (this.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.currentTmJobToSkillRelationGridResults = items;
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

        gridConfig.onEditingStart = (row) => {
            this.recordUpdated = false;
            if (row.data.skillLevel != this.domain.currentSelectedRelation.skillLevel && this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.editorPrepared = true;
                this.domain.currentSelectedRelation = row.data;
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach(relation => {
                    if (relation.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                        this.oldData = lodash.cloneDeep(relation);
                    }
                });
                this.changeSelectedRow();
                row.cancel = false;
            }
        };

        gridConfig.onKeyDown = (e) => {
            if (this.editorPrepared) {
                this.domain.recordEdited = true;
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.recordUpdated = true;
        };

        return gridConfig;
    }

    canInsert() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && !this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && !(this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && this.domain.currentSelectedRelation && this.domain.currentSelectedRelation.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return this.domain.recordEdited;
    }

    openInsertMultiple() {
        this.skillLevelFindFormComponent.showFindForm(true);
        this.multipleRecordsInsert = true;
    }

    skillLevelFindFormGridClickOK(data: SkillLevelFindFormEvent) {
        if (this.multipleRecordsInsert) {
            this.multipleRecordsInsert = false;
            this.skillLevelFindFormGridMultipleClickOK(data);
            return;
        }
        this.recordUpdated = true;
        this.domain.currentSelectedRelation.skillLevel = data[0].skillLevel;
        this.domain.currentSelectedRelation.skillDesc = data[0].skillDesc;
        this.domain.currentSelectedRelation.origBusinessUnit = data[0].businessUnit;
        this.domain.recordEdited = true;
    }

    openSkillLevelFindForm(rowIndex: number) {
        this.multipleRecordsInsert = false;
        if (!this.domain.recordEdited || this.domain.currentSelectedRelation == this.domain.currentTmJobToSkillRelationGridResults[rowIndex]) {
            this.skillLevelFindFormComponent.showFindForm(false);
            this.domain.currentSelectedRelation = this.domain.currentTmJobToSkillRelationGridResults[rowIndex];
            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach(row => {
                if (row.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                    this.oldData = lodash.cloneDeep(row);
                }
            });
            this.changeSelectedRow();
        }
    }

    skillLevelFindFormGridMultipleClickOK(skillLevelList: SkillLevelFindFormEvent) {
        if (!this.isValidForMultipleInsert(skillLevelList)) {
            return;
        }
        skillLevelList = skillLevelList.map(row => {
            row.businessUnit = this.userData.businessUnit;
            return row;
        });
        let params : SaveJobCodeToSkillRelRequestDTO = {
            "jobCodeToSkillRelationList": skillLevelList,
            "jobCode":                    this.domain.currentSelectedRecord.jobCode,
            "isNew":                      true,
            "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":                   this.domain.usingChildren
        };
        this.tmJobToSkillRelationService.updateSaveTmJobCodeToSkillRelation(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.duplicateEntry) {
                    this.messageDialogBoxService.show(this.getVariMessage('A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST'), MESSAGE_DIALOG_BOX.OK);
                }
                if (data.jobCodeToSkillRelationList && data.jobCodeToSkillRelationList.length) {
                    this.domain.currentSelectedRelation = data.jobCodeToSkillRelationList[0];
                    data.jobCodeToSkillRelationList.forEach(relation => {
                        this.domain.currentTmJobToSkillRelationGridResults.push(relation);
                        this.tmJobToSkillRelationListData.push(relation);
                    });
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = lodash.cloneDeep(this.tmJobToSkillRelationListData);
                }
                this.mapSource = new DataSource({
                    "store":    this.tmJobToSkillRelationListData.slice(),
                    "paginate": false
                });
                this.changeSelectedRow();
                this.domain.recordEdited = false;
                this.dataGrid.getGridInstance().refresh();
                // this.dataGrid.getGridInstance().selectRows(this.domain.currentSelectedRelation, false);
            }
        });
    }

    createNewTmJobToSkillRelation() {
        let newRecord = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
        };
        this.tmJobToSkillRelationListData.push(newRecord);
        this.domain.currentTmJobToSkillRelationGridResults.push(newRecord);
        this.mapSource = new DataSource({
            "store":    this.tmJobToSkillRelationListData.slice(),
            "paginate": false
        });
        this.domain.currentSelectedRelation = newRecord;
        this.changeSelectedRow();
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
        dataGrid.selectRowsByIndexes([this.domain.currentTmJobToSkillRelationGridResults.length - 1]);
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params : SaveJobCodeToSkillRelRequestDTO = {
            "jobCodeToSkillRelationList": [ this.domain.currentSelectedRelation ],
            "jobCode":                    this.domain.currentSelectedRecord.jobCode,
            "isDeleting":                 true,
            "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":                   this.domain.usingChildren
        };
        let tmJobCodeToSkillsPk = this.domain.currentSelectedRelation.tmJobCodeToSkillsPk;
        this.tmJobToSkillRelationService.updateSaveTmJobCodeToSkillRelation(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentTmJobToSkillRelationGridResults = this.domain.currentTmJobToSkillRelationGridResults.filter(row => row.tmJobCodeToSkillsPk != tmJobCodeToSkillsPk);
                this.tmJobToSkillRelationListData = this.tmJobToSkillRelationListData.filter(row => row.tmJobCodeToSkillsPk != tmJobCodeToSkillsPk);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = lodash.cloneDeep(this.tmJobToSkillRelationListData);
                this.cancelChanges();
            }
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRelation) ||
                    this.domain.currentSelectedRelation.businessUnit != this.userData.businessUnit
                )
            );
    }

    cancelChanges() {
        setTimeout(() => {
            if (this.domain.newRecord) {
                this.domain.currentSelectedRelation = {};
            } else {
                this.domain.currentSelectedRelation = lodash.cloneDeep(this.oldData);
            }
            this.domain.recordEdited = false;
            this.domain.newRecord = false;
            this.editorPrepared = false;
            this.loadGridData();
        }, 0);
    }

    onSkillLevelValueChanged(e: ValueChangedEvent,options) {
		options.data.skillLevel = lodash.toUpper(e.value);
        this.domain.currentSelectedRelation.critCode = lodash.cloneDeep(options.data.critCode);
        this.domain.recordEdited = true;
        this.targetInput = options.data;
	}

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }
        let exist = relationList.some(item => this.tmJobToSkillRelationListData.some(item2 => item2.skillLevel == item.skillLevel));
        if (exist) {
            let warningMessage = this.vari[0].A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }
}
