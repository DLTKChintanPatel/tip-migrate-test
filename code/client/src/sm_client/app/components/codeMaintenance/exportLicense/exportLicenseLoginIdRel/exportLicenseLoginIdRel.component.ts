import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/AcExportLicenseDetailDTO.model';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseDomain } from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ExportLicenseLoginIdRelService } from './exportLicenseLoginIdRel.service';
import { ValueChangedEvent } from 'devextreme/ui/html_editor';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceFormViewComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
    selector: 'export-license-loginid-rel',
    templateUrl: './exportLicenseLoginIdRel.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule
    ]
})
export class ExportLicenseLoginIdRel extends ExportLicenseCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: ExportLicenseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    multiSelectLoginIdFindForm: boolean;
    loginIdRelationListGridConfig: TipGridConfig<AcExportLicenseDetailDTO>;
    loginIdRelationListGridHelper: GridHelper;
    selectedRelation: AcExportLicenseDetailDTO;
    selectedRelationCopy: AcExportLicenseDetailDTO;
    loginIdRelationList: AcExportLicenseDetailDTO[];
    originalFactoryToDefectRelGridData: AcExportLicenseDetailDTO[];
    oldRecord: AcExportLicenseDetailDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    loginIdGridkey: AcExportLicenseDetailDTO;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent : LoginIdFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    loginIdRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    orignalGridData: AcExportLicenseDetailDTO[];

    constructor(private exportLicenseLoginIdRelService: ExportLicenseLoginIdRelService, exportLicenseLoginIdRelDomain: ExportLicenseDomain, 
        tipSharedService: TipSharedService) {
        super("exportLicenseLoginIdRel", exportLicenseLoginIdRelDomain, tipSharedService, exportLicenseLoginIdRelService);

        this.domain = exportLicenseLoginIdRelDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.multiSelectLoginIdFindForm = false;
        this.loginIdRelationList = [];
        this.originalFactoryToDefectRelGridData = [];
        this.oldRecord = {};

        this.loginIdRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LOGINID_REL_LIST_GRID_CONTAINER;
        this.loginIdRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LOGINID_REL_LIST_GRID_GENERIC_NAME;
        this.loginIdRelationList = [];
        this.loginIdRelationListGridConfig = null;
        this.initData();
    }

    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            this.loadAllGridData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            this.loadAllGridData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.loginIdRelationListGridHelper = new GridHelper(this.angularDataService, this.loginIdRelationListGridContainer, 
                this.loginIdRelationListGenericName, this.dataGrid.getGridInstance());
        this.loginIdRelationListGridConfig = this.getListGridConfigs();
        this.loadAllGridData();
    }

    initData() {
        this.selectedRelationIndex = 0;
        this.disableDeleteButton = false;
    }

    loadAllGridData() {
        this.loadExportLicenseData().then(resolved => {
            if (resolved) {
                this.refreshExportLicenseLoginIdRelGrid();
            }
        });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdRelationListGridContainer);
        gridConfig.columns = this.exportLicenseLoginIdRelService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        gridConfig.height = 500;
        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.loginIdRelationList || this.loginIdRelationList.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = e.component.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.recordEdited) {
                    this.selectedRelation = e.data;
                }
                if (this.relationNewRecord && this.selectedRelation.acExportLicenseDetailPk != 0) {
                    let newRecord = this.loginIdRelationList.filter(record => record.acExportLicenseDetailPk == 0);
                    if (newRecord.length == 1) {
                        this.selectedRelation = newRecord[0];
                    }
                }
                e.component.selectRows([this.selectedRelation], false);

                if ((this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            }
        };
        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
            if (e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
                
            } else {
                
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.recordEdited) {
                this.selectedRelation = e.data;
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.domain.recordEdited && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.loginIdRelationList);
            }
        };

        gridConfig.onRowInserting = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            this.setParamOnError();
            if (e.data.loginId || e.data.loginId === "" && e.data.loginId !== "") {
                e.data.loginId = lodash.toUpper(e.data.loginId);
            }
            if (this.isNewLoginIdAlreadyExists(e.data.loginId)) {
                let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_LOGINID_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", e.data.loginId);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                } else {
                    this.multiSelectLoginIdFindForm = false;
                }
            } else {
                e.cancel = true;
            }
        }
        return gridConfig;
    }

    addLoginIdRelation() {
        this.openLoginIdFindForm(undefined, true, false);
    }

    deleteLoginIdRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let dataGrid = this.dataGrid.getGridInstance();
        let rows: AcExportLicenseDetailDTO[] = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            // rows[0].isDelete = "T";
            if (rows[0].loginid) {
                let index = this.getDomainRelationRecordIndexByGivenField("loginid", rows[0].loginid, "L");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.refreshExportLicenseLoginIdRelGrid();
            this.domain.setRecordEdited(true);
        }
    }

    isNewLoginIdAlreadyExists(newLoginId: string) {
        let exists = false;
        for (let j = 0; j < this.loginIdRelationList.length; j++) {
            exists = this.loginIdRelationList[j].loginid == newLoginId;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    updateRelationList(recordsToSave: LoginIdFindFormEvent) {
        let duplicateList = [];
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].loginId) {
                let row: AcExportLicenseDetailDTO = {
                    "acExportLicenseDetailPk": 0,
                    "detailElsn":              0,
                    "elsn":                    this.domain.currentSelectedRecord.elsn,
                    "revision":                0,
                    "recordType":              "L",
                    "partNumber":              null,
                    "partType":                null,
                    "permission":              "T",
                    "loginid":                 recordsToSave[i].loginId,
                    "countryName":             recordsToSave[i].countryName,
                    "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                    "dateModified":            null,
                    "whoModified":             this.userData.loginId,
                };
                if (!this.isNewLoginIdAlreadyExists(recordsToSave[i].loginId)) {
                    this.loginIdRelationList.push(row);
                } else {
                    duplicateList.push(row.loginid);
                }
            }
        }
        if (duplicateList.length > 0) {
            let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST);
            warningMessage = warningMessage.replace("%1%", duplicateList.join());
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.relationNewRecord) {
                this.setParamOnError();
            } else {
                this.multiSelectLoginIdFindForm = false;
            }
        }
        this.updateDomainRelationRecords();
    }

    setParamOnError() {
        this.domain.setRecordEdited(true);
        this.relationNewRecord = true;
    }

    updateDomainRelationRecords() {
        if (this.domain.exportLicenseRelations) {
            let alreadyAdded = new Map<string, boolean>();
            for (let i = 0;i < this.loginIdRelationList.length;i++) {
                if (this.loginIdRelationList[i].acExportLicenseDetailPk == 0 && this.loginIdRelationList[i].loginid && !alreadyAdded.get(this.loginIdRelationList[i].loginid)) {
                    this.domain.exportLicenseRelations.push(this.loginIdRelationList[i]);
                    alreadyAdded.set(this.loginIdRelationList[i].loginid, true);
                } else if (this.loginIdRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.loginIdRelationList[i].acExportLicenseDetailPk, "L")] = this.loginIdRelationList[i];
                }
            }
        }
    }

    openLoginIdFindForm(index?: number, isNew?: boolean, multi?: boolean) {
        this.multiSelectLoginIdFindForm = multi ? true : false;
        this.relationNewRecord = isNew ? true : false;
        if (index != undefined && index != null) {
            this.loginIdGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.loginIdGridkey != this.selectedRelation) {
                return;
            }
            this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.loginIdRelationList);
            this.oldRecord = this.loginIdGridkey;
            this.multiSelectLoginIdFindForm = false;
        }
        this.loginIdFindFormComponent.showFindForm(null, this.multiSelectLoginIdFindForm);
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (this.multiSelectLoginIdFindForm || this.relationNewRecord) {
            this.updateRelationList(rows);
            this.domain.setRecordEdited(true);
        } else {
            if (!this.isNewLoginIdAlreadyExists(rows[0].loginId)) {
                this.loginIdGridkey.loginid = rows[0].loginId;
                this.loginIdGridkey.countryName = rows[0].countryName;
                this.domain.setRecordEdited(true);
                this.updateDomainRelationRecords();
            } else {
                let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_LOGINID_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", rows[0].loginId);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    onLoginIdValueChanged(e: ValueChangedEvent) {
        this.domain.setRecordEdited(true);
    }

    refreshExportLicenseLoginIdRelGrid() {
        this.loginIdRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getLoginRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = lodash.cloneDeep(this.loginIdRelationList);
        if (this.loginIdRelationList && this.loginIdRelationList.length > 0) {
            this.selectedRelation = this.loginIdRelationList[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    disabledCreateRelation() {
        return this.domain.isViewOnly() || this.domain.readOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || 
            !(this.domain.currentSelectedRecord.acExportLicensePk > 0)
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.domain.isViewOnly() || this.domain.readOnly
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }
}
