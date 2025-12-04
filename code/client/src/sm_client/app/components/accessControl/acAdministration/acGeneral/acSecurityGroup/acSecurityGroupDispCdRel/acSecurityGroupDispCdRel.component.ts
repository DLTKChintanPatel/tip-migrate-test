'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GSecToDisCdRel } from 'src/sm_client/app/common/dataservice/domain/gSecToDisCdRel.model';
import { SecGrpToDispCdRelDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToDispCdRelDTO.model';
import { SecGrpToDispCdRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToDispCdRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import { DispositionCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupDispCdRelService } from './acSecurityGroupDispCdRel.service';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-disp-cd-rel',
    templateUrl: './acSecurityGroupDispCdRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DispositionCodeFindFormComponent
    ],    
})
export class AcSecurityGroupDispCdRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupDispCdRelService: AcSecurityGroupDispCdRelService;
    angularDataService: AngularDataService;
    secGrpToDispCdRelationGridData: SecGrpToDispCdRelDTO[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToDispCdGridComponent') secGrpToDispCdGridComponent:GridComponent;
    @ViewChild(DispositionCodeFindFormComponent) dispositionCodeFindFormComponent: DispositionCodeFindFormComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;
    gridKey: any;
    
    constructor(acSecurityGroupDispCdRelService : AcSecurityGroupDispCdRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupDispCdRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupDispCdRelService = acSecurityGroupDispCdRelService;
        this.angularDataService = angularDataService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToDispCdRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        // this.gridSecurityGroupDispCdRelContainer = 'gridContainer';
        // this.gridSecurityGroupDispCdRelConfig = this.getGridConfigs(this);
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        // if (this.domain.secGrpToDispCdRelationGridData && this.domain.secGrpToDispCdRelationGridData.length > 0) {
        //     this.secGrpToDispCdRelationGridData = this.domain.secGrpToDispCdRelationGridData;
        // } else
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToDispCdRelationGridData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToDispCdRelationGridData();
            }
            self.relationDataEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    loadSecGrpToDispCdRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToDispCdRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToDispCdRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToDispCdRelList) {
                        this.secGrpToDispCdRelationGridData = data.securityGrpToDispCdRelList;
                    } else {
                        this.secGrpToDispCdRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToDispCdRelationGridData.length > 0) ;
                    this.secGrpToDispCdGridComponent.getGridInstance().refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":    this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":     this.userData.businessUnit,
            "gsecToDisCdRelPk": 0
        };
        this.secGrpToDispCdRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToDispCdRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToDispCdGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteSecurityGroupRelation() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params: SecGrpToDispCdRelSaveRequestDTO = {
            "secGrpToDispCdRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToDispCdRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToDispCdRel(params).pipe(map(response => response.body ))
        .subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToDispCdRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToDispCdRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToDispCdGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToDispCdRelationGridData = data.securityGrpToDispCdRelList;
                this.secGrpToDispCdGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data: any[] = [];
        let param = {
            "gsecToDisCdRelPk": 0,
            "disCode":          this.selectedRelation.disCode ? this.selectedRelation.disCode.toUpperCase() : null,
            "businessUnit":     this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToDispCdRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.secGrpToDispCdRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.secGrpToDispCdRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.secGrpToDispCdGridComponent.getGridInstance();
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.secGrpToDispCdRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupDispCdRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToDispCdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToDispCdRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToDispCdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 ||  ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("disCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("disCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToDispCdRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToDispCdRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gsecToDisCdRelPk = e.data.gsecToDisCdRelPk;
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.secGrpToDispCdRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'disCode') {
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_DISP_CD
                        }
    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            // if (e.dataField == "disCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.disCode = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openDisCodeFindForm(index) {
        let datagrid = this.secGrpToDispCdGridComponent.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToDispCdRelationGridData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        this.dispositionCodeFindFormComponent.showFindForm(this.multiSelectFindForm);
        
    }

    openDisCodeFindFormToInsertMultiple() {
        // angular.element('#locationQuery').modal('show');
        this.multiSelectFindForm = true;
        this.dispositionCodeFindFormComponent.showFindForm(this.multiSelectFindForm);
    }

    //For Multiple
    dispositionCodeFindFormGridClickOK(data) {
        if( this.multiSelectFindForm){
            this.saveSecGrpToDispCdRel(data);
        }else{
            this.gridKey.disCode = data[0].disCode;
            this.gridKey.dispCdDesc = data[0].disLongDesc;
            this.gridKey.businessUnit = this.userData.businessUnit;
            this.gridKey.origBusinessUnit = data[0].businessUnit;
            this.gridKey.whoModified = this.userData.loginId;
            this.gridKey.dateRevised = this.getCurrentDate();
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }
    }

    //For single
    // dispositionCodeFindFormMultipleGridClickOK(data) {
    //     this.saveSecGrpToDispCdRel(data);
    // }
    //Find Form End

    saveSecGrpToDispCdRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let exists = false;

        let params: SecGrpToDispCdRelSaveRequestDTO = {
            "secGrpToDispCdRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].disCode) {
                exists = false;
                for (var j = 0; j < this.secGrpToDispCdRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFindForm && this.gridDataCopyBeforeInserting[j].disCode && (this.gridDataCopyBeforeInserting[j].disCode == data[i].disCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFindForm && this.secGrpToDispCdRelationGridData[j].disCode == data[i].disCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var secGrpToDispCdRel: GSecToDisCdRel = {
                        "gsecToDisCdRelPk": this.oldRecord.gsecToDisCdRelPk ? this.oldRecord.gsecToDisCdRelPk : 0,
                        "securityGroup":    this.domain.currentSelectedRecord.securityGroup,
                        "disCode":          data[i].disCode,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate()
                    };
                    params.secGrpToDispCdRelList.push(secGrpToDispCdRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_NC_DISP_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToDisCdRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_DISP_CD;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToDispCdRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_DISP_CD") {
                        let warningMessage = this.vari[0].ENTER_VALID_DISP_CD;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToDisCdRelPk != 0) {
                            this.loadSecGrpToDispCdRelationGridData();
                        }
                    } else {
                        let warningMessage = result.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectFindForm = false;
                    }
                    this.disableDeleteButton = false;
                    this.secGrpToDispCdRelationGridData = result.securityGrpToDispCdRelList;
                    this.secGrpToDispCdGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate:any = new Date();
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
    }

    onTemplateNameValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.relationDataEdited = true;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType == "stateChange" && this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        }
        return true;
    }
}

