// LINT_TAG 559ED7932CDCAEBD73AD848E45E60558ECEDB7F41F9A2F707C23C59729A6F9C6
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { FactoryToDispositionRelationCommonController } from '../factoryToDispositionRelationCommon.controller';
import { FactoryToDispositionRelationResultService } from './factoryToDispositionRelationResult.svc';
import { FactoryToDispositionRelationDomain, FactoryToDispositionRelationDomainEventTypes} from '../factoryToDispositionRelation.domain';
import { CodeMaintenanceGridInfo } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { StandardDispositionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.component';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../../common/enums-angular';
import { FactoryDisposionCommentRelDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDisposionCommentRelDTO.model';
import { FactoryDispCommentlRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDispCommentlRelDeleteRequestDTO.model';
import { FactoryDispositionCommentRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDispositionCommentRelSaveRequestDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import lodash from "lodash";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FactoryToDispositionRelationService } from '../factoryToDispositionRelation.svc';


@Component({
	selector: 'factory-to-disposition-relation-result',
	templateUrl: './factoryToDispositionRelationResult.html'
})
export class FactoryToDispositionRelationResult extends FactoryToDispositionRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    factoryToDispositionRelationResultService: FactoryToDispositionRelationResultService;
    dataService: DataService;
    domain: FactoryToDispositionRelationDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralFactoryDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<FactoryDisposionCommentRelDTO>;
    gridListHelper: GridHelper;
    factoryToDispositionRelationGridData: FactoryDisposionCommentRelDTO;
    gridDataCopyBeforeInserting: FactoryDisposionCommentRelDTO;
    oldRecord: FactoryDisposionCommentRelDTO;
    disableDeleteButton: boolean;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    multiSelectDispCommentFindForm: boolean;
    newRec: number;
    dispCommentAttachSettings: TipAttachmentSettings;
    selectedRelation: FactoryDisposionCommentRelDTO;
    selectedRelationCopy: FactoryDisposionCommentRelDTO;
    selectedRelationIndex: number;
    dispositionGridkey: FactoryDisposionCommentRelDTO;
    dispCommentNotes: string;

    @ViewChild(StandardDispositionFindFormComponent) standardDispositionFindForm: StandardDispositionFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(factoryToDispositionRelationResultService: FactoryToDispositionRelationResultService, dataService: DataService, uiRouter: UIRouter, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super('factoryToDispositionRelationList', factoryToDispositionRelationService, dataService, uiRouter, factoryToDispositionRelationDomain, tipSharedService, messageDialogBoxService);
        
        this.dataService = dataService;
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationResultService = factoryToDispositionRelationResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.languageObject;
        this.factoryToDispositionRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITIO_RELATION_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITIO_RELATION_GRID_GENERIC_NAME;
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectDispCommentFindForm = false;
        this.newRec = 0;
        this.disableDeleteButton = false;

        //let isAttachmentViewOnly = this.domain.viewOnly || this.disableDeleteButton;
        this.dispCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.dispCommentAttachSettings);
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FACTORY_CHANGED", () => {
            this.refreshFactoryToDispositionRelationGrid(); 
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData() {
        this.gridListConfig = this.getListGridConfigs();
        this.loadFactoryToDispositionData();
    }

    loadFactoryToDispositionData() {
        this.fetchFactoryToDispositionRelDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.disableDeleteButton = lodash.size(this.domain.factoryDispositionData) < 1;
                this.factoryToDispositionRelationGridData = this.domain.factoryDispositionData;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshFactoryToDispositionRelationGrid() {
        this.factoryToDispositionRelationGridData = this.domain.factoryDispositionData;
            if (this.factoryToDispositionRelationGridData && this.factoryToDispositionRelationGridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
                this.getDispNotesData(this.selectedRelation);
            }
            this.relationDataEdited = false;
    }

    addDispCommentRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: FactoryDisposionCommentRelDTO = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "ncStdDspToFctPk":  0
        };
        this.factoryToDispositionRelationGridData.push(params);
        this.selectedRelationIndex = this.factoryToDispositionRelationGridData.length - 1;
        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteDispCommentRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        })
    }

    deleteRelation() {
        let params: FactoryDispCommentlRelDeleteRequestDTO = {
            "ncStdDspToFctPk": this.selectedRelation.ncStdDspToFctPk,
            "factoryCode":     this.domain.currentSelectedRecord.factoryCode,
            "queryLbu":        this.domain.queryData.usingChildren,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
        };
        this.factoryToDispositionRelationResultService.deleteFactoryToDispositionComment(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.factoryToDispositionRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.factoryToDispositionRelationGridData.length > 0) {
                    this.disableDeleteButton = false;
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.factoryToDispositionRelationGridData = data.factoryDispositionData;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveDispCommentRelation() {
        let data: FactoryDisposionCommentRelDTO[] = [];
        let param: FactoryDisposionCommentRelDTO = {
            "ncStdDspToFctPk": 0,
            "uniquesn":        this.selectedRelation.uniquesn ? this.selectedRelation.uniquesn : 0,
            "shortDesc":       this.selectedRelation.shortDesc,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDispCommentFindForm) {
            this.saveFactoryToDispositionRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.factoryToDispositionRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToDispositionRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToDispositionRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
            this.getDispNotesData(this.selectedRelation);
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.factoryToDispositionRelationResultService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            let keys = e.component.getSelectedRowKeys();
            if (this.factoryToDispositionRelationGridData && this.factoryToDispositionRelationGridData.length > 0) {
                if (keys.length == 0 && !this.newRec) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes([this.newRec]);
                }
            } else {
                this.selectedRelation = null;
                this.disableDeleteButton = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationIndex = this.factoryToDispositionRelationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                this.getDispNotesData(this.selectedRelation);
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if (e.selectedRowsData.length > 0) {
                if (e.selectedRowsData[0].businessUnit != this.userData.businessUnit) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("shortDesc", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("shortDesc", "allowEditing", false);
                }
            } else {
                this.disableDeleteButton = true;
                e.component.columnOption("shortDesc", "allowEditing", false);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                e.component.columnOption("shortDesc", "allowEditing", false);
            }
            if ((this.domain.viewOnly) || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.relationDataEdited == false) {
                this.newRec = this.factoryToDispositionRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
                this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.factoryToDispositionRelationGridData.indexOf(e.data);
            if (this.relationDataEdited == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
            this.oldRecord.ncStdDspToFctPk = e.data.ncStdDspToFctPk;
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.factoryToDispositionRelationGridData);
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "shortDesc") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.shortDesc = args.value;
            //         this.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridStandardDispositionFindForm(index: number) {
        let datagrid = this.dataGrid.getGridInstance();;
        this.dispositionGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.factoryToDispositionRelationGridData);
        this.oldRecord = this.dispositionGridkey;

        this.multiSelectDispCommentFindForm = false;
        this.standardDispositionFindForm.showFindForm(this.multiSelectDispCommentFindForm);
    }

    openStandardDispositionFindForm() {
        this.multiSelectDispCommentFindForm = true;
        this.standardDispositionFindForm.showFindForm(this.multiSelectDispCommentFindForm);
    }

    standardDispositionFindFormGridClickOK(data) {
        if (this.multiSelectDispCommentFindForm) {
            this.saveFactoryToDispositionRel(data);
        } else {
            this.dispositionGridkey.shortDesc = data[0].shortDesc;
            this.dispositionGridkey.whoModified = this.userData.loginId;
            this.dispositionGridkey.dateModified = this.getCurrentDate();
            this.dispositionGridkey.businessUnit = this.userData.businessUnit;
            this.dispositionGridkey.origBusinessUnit = data[0].businessUnit;
            this.dispCommentNotes = data.memoText;
            this.dispCommentAttachSettings.attachmentGrp = data[0].attachmentGrp;
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveFactoryToDispositionRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params: FactoryDispositionCommentRelSaveRequestDTO = {
            "gFactoryDispositionRel": [],
            "factoryCode":            null
        };

        let exists = false;

        for (let i = 0; i < data.length; i++) {
            if (data[i].shortDesc) {
                exists = false;
                for (let j = 0; j < this.factoryToDispositionRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectDispCommentFindForm && this.gridDataCopyBeforeInserting[j].shortDesc && (this.gridDataCopyBeforeInserting[j].shortDesc == data[i].shortDesc)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectDispCommentFindForm && this.factoryToDispositionRelationGridData[j].shortDesc == data[i].shortDesc) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let FactoryDispRel: FactoryDisposionCommentRelDTO = {
                        "ncStdDspToFctPk":  0,
                        "factoryCode":      this.domain.currentSelectedRecord.factoryCode,
                        "uniquesn":         data[i].uniquesn,
                        "shortDesc":        data[i].shortDesc,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                        // "attachmentGrp": this.selectedRelation.attachmentGrp,
                        // "memoText": this.dispCommentNotes,
                        // "textEdited": this.selectedRelation.textEdited
                    };
                    params.gFactoryDispositionRel.push(FactoryDispRel);
                    params.oldRecordKey = this.oldRecord.ncStdDspToFctPk ? this.oldRecord.ncStdDspToFctPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_DISP_COMMENT_REL_EXIST;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    if (data[i].ncStdDspToFctPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDispCommentFindForm = false;
                    }
                }
                params.factoryCode = this.domain.currentSelectedRecord.factoryCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DISP_COMMENT;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.queryData.usingChildren;
            this.factoryToDispositionRelationResultService.saveFactoryToDispComment(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_DISP_COMMENT") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DISP_COMMENT;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.ncStdDspToFctPk != 0) {
                            this.loadFactoryToDispositionData();
                        }
                    } else {
                        this.warningMessage = result.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectDispCommentFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDispCommentFindForm = false;
                    }
                    // this.selectedRelation.textEdited = false;
                    this.factoryToDispositionRelationGridData = result.factoryDispositionData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        let formattedDate = dateToFrmtDate(currentDate);
        return formattedDate;
    }

    getDispNotesData(data) {
        if (data) {
            this.dispCommentAttachSettings.attachmentGrp = data.attachmentGrp;
            this.dispCommentAttachSettings.businessUnit = data.origBusinessUnit;
            this.dispCommentNotes = data.memoText;
        } else {
            this.dispCommentAttachSettings.attachmentGrp = 0;
            this.dispCommentNotes = '';
        }
    }

    onStandardDispositionValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.shortDesc = e.value;
        this.relationDataEdited = true;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    /*Since it is read only

    // updateText() {
    //     if (this.relationDataEdited == false) {
    //         this.selectedRelationCopy = lodash.cloneDeep(this.selectedTaskCode);
    //     }
    //     this.selectedRelation.memoText = this.dispCommentNotes;
    //     this.selectedRelation.textEdited = true;
    //     this.relationDataEdited = true;
    // }

    // saveAttachments(grp) {
    //     if (this.relationDataEdited == false) {
    //         this.selectedRelationCopy = lodash.cloneDeep(this.selectedTaskCode);
    //     }
    //     this.selectedRelation.attachmentGrp = grp;
    //     this.relationDataEdited = true;
    // }

    */
}