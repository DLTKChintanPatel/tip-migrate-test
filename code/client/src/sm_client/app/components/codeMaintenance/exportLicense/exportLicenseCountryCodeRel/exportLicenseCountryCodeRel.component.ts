import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExportLicenseCountryCodeRelService } from './exportLicenseCountryCodeRel.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { CountryCodeFindFormComponent, CountryCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/AcExportLicenseDetailDTO.model';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseDomain } from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'export-license-country-code-rel',
    templateUrl: './exportLicenseCountryCodeRel.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class ExportLicenseCountryCodeRel extends ExportLicenseCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: ExportLicenseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    multiSelectCountryCodeFindForm: boolean;
    countryCodeRelationListGridConfig: TipGridConfig<AcExportLicenseDetailDTO>;
    countryCodeRelationListGridHelper: GridHelper;
    selectedRelation: AcExportLicenseDetailDTO;
    selectedRelationCopy: AcExportLicenseDetailDTO;
    countryCodeRelationList: AcExportLicenseDetailDTO[];
    originalFactoryToDefectRelGridData: AcExportLicenseDetailDTO[];
    oldRecord: AcExportLicenseDetailDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    countryCodeGridkey: AcExportLicenseDetailDTO;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(CountryCodeFindFormComponent) countryCodeFindFormComponent : CountryCodeFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    countryCodeRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    countryCodeRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    orignalGridData: AcExportLicenseDetailDTO[];

    constructor(private exportLicenseCountryCodeRelService: ExportLicenseCountryCodeRelService, exportLicenseCountryCodeRelDomain: ExportLicenseDomain, 
        tipSharedService: TipSharedService) {
        super("exportLicenseCountryCodeRel", exportLicenseCountryCodeRelDomain, tipSharedService, exportLicenseCountryCodeRelService);

        this.domain = exportLicenseCountryCodeRelDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.multiSelectCountryCodeFindForm = false;
        this.countryCodeRelationList = [];
        this.oldRecord = {};

        this.countryCodeRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_COUNTRY_CODE_REL_LIST_GRID_CONTAINER;
        this.countryCodeRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_COUNTRY_CODE_REL_LIST_GRID_GENERIC_NAME;
        this.countryCodeRelationList = [];
        this.countryCodeRelationListGridConfig = null;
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
        this.countryCodeRelationListGridHelper = new GridHelper(this.angularDataService, this.countryCodeRelationListGridContainer, 
                this.countryCodeRelationListGenericName, this.dataGrid.getGridInstance());
        this.countryCodeRelationListGridConfig = this.countryCodeExportRelGetGridConfig();
        this.loadAllGridData();
    }

    initData() {
        this.selectedRelationIndex = 0;
        this.disableDeleteButton = false;
    }

    loadAllGridData() {
        this.loadExportLicenseData().then(resolved => {
            if (resolved) {
                this.refreshExportLicenseCountryCodeRelGrid();
            }
        });
    }

    countryCodeExportRelGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.countryCodeRelationListGridContainer);
        gridConfig.columns = this.exportLicenseCountryCodeRelService.getListGridColumns(this.vari[0]);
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
            if (!this.countryCodeRelationList || this.countryCodeRelationList.length == 0) {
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
                    let newRecord = this.countryCodeRelationList.filter(record => record.acExportLicenseDetailPk == 0);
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
                this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.countryCodeRelationList);
            }
        };

        gridConfig.onRowInserting = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            this.setParamOnError();
            if (e.data.countryCode || e.data.countryCode === "" && e.data.countryCode !== "") {
                e.data.countryCode = lodash.toUpper(e.data.countryCode);
            }
            if (this.isNewCountryCodeAlreadyExists(e.data.countryCode)) {
                let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", e.data.countryCode);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                } else {
                    this.multiSelectCountryCodeFindForm = false;
                }
            } else {
                e.cancel = true;
            }
        }
        return gridConfig;
    }

    addCountryCodeRelation() {
        this.openCountryCodeFindForm(undefined, true, false);
    }

    deleteCountryCodeRelation() {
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
            if (rows[0].countryCode) {
                let index = this.getDomainRelationRecordIndexByGivenField("countryCode", rows[0].countryCode, "C");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.refreshExportLicenseCountryCodeRelGrid();
            this.domain.setRecordEdited(true);
        }
    }

    isNewCountryCodeAlreadyExists(newCountryCode: string) {
        let exists = false;
        for (let j = 0; j < this.countryCodeRelationList.length; j++) {
            exists = this.countryCodeRelationList[j].countryCode == newCountryCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    updateRelationList(recordsToSave: CountryCodeFindFormEvent) {
        let duplicateList = [];
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].countryCode) {
                let row: AcExportLicenseDetailDTO = {
                    "acExportLicenseDetailPk": 0,
                    "detailElsn":              0,
                    "elsn":                    this.domain.currentSelectedRecord.elsn,
                    "revision":                0,
                    "recordType":              "C",
                    "partNumber":              null,
                    "partType":                null,
                    "loginid":                 "",
                    "permission":              "T",
                    "countryCode":             recordsToSave[i].countryCode,
                    "countryName":             recordsToSave[i].countryName,
                    "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                    "dateModified":            null,
                    "whoModified":             this.userData.loginId,
                    // "isUpdated":               "T",
                };
                if (!this.isNewCountryCodeAlreadyExists(recordsToSave[i].countryCode)) {
                    this.countryCodeRelationList.push(row);
                } else {
                    duplicateList.push(row.countryCode);
                }
            }
        }
        if (duplicateList.length > 0) {
            let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST);
            warningMessage = warningMessage.replace("%1%", duplicateList.join());
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.relationNewRecord) {
                this.setParamOnError();
            } else {
                this.multiSelectCountryCodeFindForm = false;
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
            for (let i = 0;i < this.countryCodeRelationList.length;i++) {
                if (this.countryCodeRelationList[i].acExportLicenseDetailPk == 0 && this.countryCodeRelationList[i].countryCode && !alreadyAdded.get(this.countryCodeRelationList[i].countryCode)) {
                    this.domain.exportLicenseRelations.push(this.countryCodeRelationList[i]);
                    alreadyAdded.set(this.countryCodeRelationList[i].countryCode, true);
                } else if (this.countryCodeRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.countryCodeRelationList[i].acExportLicenseDetailPk, "C")] = this.countryCodeRelationList[i];
                }
            }
        }
    }

    openCountryCodeFindForm(index?: number, isNew?: boolean, multi?: boolean) {
        this.multiSelectCountryCodeFindForm = multi ? true : false;
        this.relationNewRecord = isNew ? true : false;
        if (index != undefined && index != null) {
            this.countryCodeGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.countryCodeGridkey != this.selectedRelation) {
                return;
            }
            this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.countryCodeRelationList);
            this.oldRecord = this.countryCodeGridkey;
            this.multiSelectCountryCodeFindForm = false;
        }
        this.countryCodeFindFormComponent.showFindForm(this.multiSelectCountryCodeFindForm);
    }

    countryCodeFindFormGridClickOK(rows: CountryCodeFindFormEvent) {
        if (this.multiSelectCountryCodeFindForm || this.relationNewRecord) {
            this.updateRelationList(rows);
            this.domain.setRecordEdited(true);
        } else {
            if (!this.isNewCountryCodeAlreadyExists(rows[0].countryCode)) {
                this.countryCodeGridkey.countryCode = rows[0].countryCode;
                this.countryCodeGridkey.countryName = rows[0].countryName;
                this.domain.setRecordEdited(true);
                this.updateDomainRelationRecords();
            } else {
                let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", rows[0].countryCode);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    refreshExportLicenseCountryCodeRelGrid() {
        this.countryCodeRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = lodash.cloneDeep(this.countryCodeRelationList);
        if (this.countryCodeRelationList && this.countryCodeRelationList.length > 0) {
            this.selectedRelation = this.countryCodeRelationList[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    disabledCreateRelation() {
        return this.domain.isViewOnly() || this.domain.readOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || 
            !(this.domain.currentSelectedRecord.acExportLicensePk > 0);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.domain.isViewOnly() || this.domain.readOnly
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    onCountryCodeValueChanged(e: ValueChangedEvent) {
        this.domain.setRecordEdited(true);
    }
}
