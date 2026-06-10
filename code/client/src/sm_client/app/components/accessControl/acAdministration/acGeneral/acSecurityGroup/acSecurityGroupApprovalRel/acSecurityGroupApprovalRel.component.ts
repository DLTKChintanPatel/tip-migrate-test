'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GSecToApprGrp } from 'src/sm_client/app/common/dataservice/domain/gSecToApprGrp.model';
import { SecGrpToApprRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToApprRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm } from '../../../../../../utils/dateUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupApprovalRelService } from './acSecurityGroupApprovalRel.service';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { SecGrpToApprDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToApprDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'ac-security-group-approval-rel',
    templateUrl: './acSecurityGroupApprovalRel.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        ReassigneeFindFormComponent,
        DxTextBoxModule
    ],    
})
export class AcSecurityGroupApprovalRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupApprovalRelService: AcSecurityGroupApprovalRelService;
    angularDataService: AngularDataService;
    secGrpToApprRelationGridData: any[];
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
    @ViewChild('secGrpToApprRelationGridComponent') secGrpToApprRelationGridComponent:GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;
    gridKey: any;
    fromModuleScreen: string;
    thisContext: AcSecurityGroupApprovalRelComponent = this;
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }
    
    constructor(acSecurityGroupApprovalRelService : AcSecurityGroupApprovalRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupApprovalRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);

        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupApprovalRelService = acSecurityGroupApprovalRelService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToApprRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        // this.gridSecurityGroupApprovalRelContainer = 'gridContainer';
        // this.gridSecurityGroupApprovalRelConfig = this.getGridConfigs(this);
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        // if (this.domain.secGrpToApprRelationGridData && this.domain.secGrpToApprRelationGridData.length > 0) {
        //     this.secGrpToApprRelationGridData = this.domain.secGrpToApprRelationGridData;
        // } else
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToApprRelationGridData();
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
                self.loadSecGrpToApprRelationGridData();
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

    loadSecGrpToApprRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToApprRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToApprRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToApprRelList) {
                        this.secGrpToApprRelationGridData = data.securityGrpToApprRelList;
                    } else {
                        this.secGrpToApprRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToApprRelationGridData.length > 0) ;
                    this.secGrpToApprRelationGridComponent.getGridInstance().refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":    this.userData.businessUnit,
            "gsecToApprGrpPk": 0
        };
        this.secGrpToApprRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToApprRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToApprRelationGridComponent.getGridInstance();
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
        let params: SecGrpToApprRelSaveRequestDTO = {
            "secGrpToApprRelList": [],
            "securityGroup":       this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":        this.userData.businessUnit,
            "isDeleting":          true
        };
        params.secGrpToApprRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToApprRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApprRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToApprRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToApprRelationGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToApprRelationGridData = data.securityGrpToApprRelList;
                this.secGrpToApprRelationGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data: any[] = [];
        let param = {
            "gsecToApprGrpPk": 0,
            "approvalGroup":   this.selectedRelation.approvalGroup ? this.selectedRelation.approvalGroup.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToApprRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.secGrpToApprRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.secGrpToApprRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.secGrpToApprRelationGridComponent.getGridInstance();
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.secGrpToApprRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupApprovalRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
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
                self.selectedRelation = self.secGrpToApprRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToApprRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToApprRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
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
                e.component.columnOption("approvalGroup", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("approvalGroup", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToApprRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToApprRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gsecToApprGrpPk = e.data.gsecToApprGrpPk;
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.secGrpToApprRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'approvalGroup') {
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP
                        }
    ];
                }
            });
        };

        gridConfig.onRowUpdating = ( e ) =>{
            // TODO: Fix hlog usage - $log.info( 'onRowUpdating', e );
            let d = $.Deferred();
            e.cancel = d.promise();

            if ( ( e.oldData.approvalGroup != e.newData.approvalGroup ) && e.newData.approvalGroup ) {
                let params = {
                    "isSearchByPerson":                false,
                    "isSearchByApprGrp":               true,
                    "isSearchByCommCode":              false,
                    "isSearchByEndUsePartModelNumber": false,
                    "apprGrp":                         e.newData.approvalGroup,
                    "businessUnit":                    this.userData.businessUnit
                };
                this.angularDataService.findAssigneeList( params ).subscribe( data =>{
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.assigneeRecordList.length > 0 && data.assigneeRecordList[0].groupName) {
                            e.key.approvalGroupDesc = data.assigneeRecordList[0].groupName;
                        } else {
                            e.key.approvalGroupDesc = "";
                        }
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            // if (e.dataField == "approvalGroup") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.approvalGroup = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openApprovalGroupFindForm(index) {
        let datagrid = this.secGrpToApprRelationGridComponent.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToApprRelationGridData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        this.fromModuleScreen = "APPROVAL_FIND_FORM";
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.multiSelectFindForm);
        });
    }

    openApprovalGroupFindFormToInsertMultiple() {
        this.multiSelectFindForm = true;
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.multiSelectFindForm);
        });
    }

    approvalGroupClickOk(data) {
        // if (this.multiSelectFindForm) {
        //     this.saveSecGrpToApprRel(data);
        // } else {
        //     this.gridKey.approvalGroup = data[0].approvalGroup;
        //     this.gridKey.approvalGroupDesc = data[0].approvalGroupDesc;
        //     this.gridKey.businessUnit = data[0].businessUnit;
        //     this.gridKey.whoModified = this.userData.loginId;
        //     this.gridKey.dateRevised = this.getCurrentDate();
        //     this.relationDataEdited = true;
        //     this.relationNewRecord = true;
        // }

        this.gridKey.approvalGroup = data.apprGrp;
        this.gridKey.approvalGroupDesc = data.groupName;
        this.gridKey.origBusinessUnit = data.businessUnit;
        this.gridKey.businessUnit = this.userData.businessUnit;
        this.gridKey.whoModified = this.userData.loginId;
        this.gridKey.dateRevised = this.getCurrentDate();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    //Find Form End

    saveSecGrpToApprRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params: SecGrpToApprRelSaveRequestDTO = {
            "secGrpToApprRelList": [],
            "securityGroup":       "",
            "businessUnit":        this.userData.businessUnit
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].approvalGroup) {
                exists = false;
                for (var j = 0; j < this.secGrpToApprRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFindForm && this.gridDataCopyBeforeInserting[j].approvalGroup && (this.gridDataCopyBeforeInserting[j].approvalGroup == data[i].approvalGroup)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFindForm && this.secGrpToApprRelationGridData[j].approvalGroup == data[i].approvalGroup) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var secGrpToApprRel : GSecToApprGrp = {
                        "gsecToApprGrpPk": this.oldRecord.gsecToApprGrpPk ? this.oldRecord.gsecToApprGrpPk : 0,
                        "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
                        "approvalGroup":   data[i].approvalGroup,
                        "businessUnit":    data[i].businessUnit,
                        "whoModified":     this.userData.loginId,
                        "dateModified":    dateToFrmtDateDetailedWithoutAmPm(this.getCurrentDate(), true)
                    };
                    params.secGrpToApprRelList.push(secGrpToApprRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_APPROVAL_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToApprGrpPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToApprRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (this.oldRecord.gsecToApprGrpPk != 0) {
                        this.loadSecGrpToApprRelationGridData();
                    } else {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectFindForm = false;
                    }
                    this.disableDeleteButton = false;
                    this.secGrpToApprRelationGridData = result.securityGrpToApprRelList;
                    this.secGrpToApprRelationGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate: any = new Date();
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
    }

    onTemplateNameValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData<SecGrpToApprDTO, SecGrpToApprDTO>): void {
        options.data.approvalGroup = e.value ? e.value.toUpperCase() : "";
        this.relationDataEdited = true;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType == "stateChange" && this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        }
        return true;
    }
}
