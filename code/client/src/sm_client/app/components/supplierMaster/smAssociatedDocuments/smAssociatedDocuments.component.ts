import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmAssociatedDocumentsService } from "./smAssociatedDocuments.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from '../../common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from '../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { DmDocumentFindFormComponent } from '../../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { DMDocumentDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentDTO.model';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DmCreateAttachmentWithoutContentDTO } from 'src/sm_client/app/common/dataservice/dto/dmCreateAttachmentWithoutContentDTO.model';
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { DmDocumentSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentSaveRequestDTO.model';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import dxDataGrid, { Row } from 'devextreme/ui/data_grid';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';

@Component({
    selector: 'sm-associated-documents',
    templateUrl: './smAssociatedDocuments.html'
})
export class SmAssociatedDocumentsComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smAssociatedDocumentsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedDocumentsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedDocumentsGridConfig: TipGridConfig<DmDocumentResultDTO>;
    smAssociatedDocumentsGridHelper: GridHelper;
    smAssociatedDocumentsGridData: DmDocumentResultDTO[];
    smDocumentsSubmittalGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smDocumentsSubmittalGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smDocumentsSubmittalGridConfig: TipGridConfig<any>;
    smDocumentsSubmittalGridHelper: GridHelper;
    smDocumentsSubmittalGridData: any[];
    smRowData: any;
    stateName: any;
    gridCanEdit: boolean;
    internalUser: boolean;
    restrictCustomer: boolean;
    userCanEdit: boolean;
    isSmAssocViewOnly: boolean;
    disableSubmitBtn: boolean;
    smDocumentsSubmittal: any;
    inputElem: any;
    fileRef: any[];
    attachedDocuments: any[];
    initViewOnlyDocSubmittal: boolean;
    enablePoNumberFindForm: boolean;
    enableReceiverNumFindForm: boolean;
    typeCodeNotR: boolean;
    typeCodeNotP: boolean;
    receiverFindForm = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    dmDocumentFindForm = new LazyLoadedChildHelper<DmDocumentFindFormComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    
    @ViewChild(ReceiverFindFormComponent) set reassignFindFormInit(element: ReceiverFindFormComponent) {
        this.receiverFindForm.componentSetter(element);
    }
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }
    @ViewChild(DmDocumentFindFormComponent) set dmDocumentFindFormInit(element: DmDocumentFindFormComponent) {
        this.dmDocumentFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('smAssociatedDocumentsGrid') smAssociatedDocumentsGrid: GridComponent;
    @ViewChild('smDocumentsSubmittalGrid') smDocumentsSubmittalGrid: GridComponent;
    
    constructor(public smAssociatedDocumentsService: SmAssociatedDocumentsService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smAssociatedDocuments", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.smAssociatedDocumentsGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_DOCUMENTS_GRID_CONTAINER;
        this.smDocumentsSubmittalGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_DOCUMENTS_SUBMITAL_GRID_CONTAINER;
        this.smAssociatedDocumentsGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_DOCUMENTS_GENERIC_NAME;
        this.smDocumentsSubmittalGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_DOCUMENTS_SUBMITAL_GENERIC_NAME;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.restrictCustomer = (this.userData.restrictCustomer == null ? false : true);
        this.disableSubmitBtn = true;
        this.smDocumentsSubmittal = {};
        this.inputElem = null;
        this.fileRef = [];
        this.attachedDocuments = [];
        if (!this.domain.accessMap.tsAssocDox7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsAssocDox7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmAssocViewOnly = this.domain.getSupplierReadOnly();
        this.gridCanEdit = !this.isSmAssocViewOnly;
        this.gridCanEdit = this.userData.allowDenyMap.DMTypesCreate.includes('DM'); //.contains('DM')?true:false;
        this.applyMenuItemAccess();
        this.loadSMAssociatedDocumentsGrid();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocViewOnly = !this.userCanEdit;
                if (this.isSmAssocViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMAssociatedDocumentsGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocViewOnly = !this.userCanEdit;
                if (this.isSmAssocViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMAssociatedDocumentsGrid();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smAssociatedDocumentsGridHelper = new GridHelper(this.dataService, this.smAssociatedDocumentsGridContainer, this.smAssociatedDocumentsGenericName, this.smAssociatedDocumentsGrid.getGridInstance());
        this.smDocumentsSubmittalGridHelper = new GridHelper(this.dataService, this.smDocumentsSubmittalGridContainer, this.smDocumentsSubmittalGenericName, this.smDocumentsSubmittalGrid.getGridInstance());
        this.smAssociatedDocumentsGridConfig = this.getListGridConfig();
        this.smDocumentsSubmittalGridConfig = this.getDocumentsSubmittalListGridConfig();
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        /*If user is restrictSupplier, they have no permission to edit docs regardless of menu security*/
        let accessType: string = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmAssocViewOnly = true;
        this.gridCanEdit = false;
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<DmDocumentResultDTO> {
        let gridConfig: TipGridConfig<DmDocumentResultDTO> = GridComponent.getGridDefaultConfig(this.smAssociatedDocumentsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.smAssociatedDocumentsService.getListGridColumns(this.vari[0]);
        gridConfig.selection = { "mode": 'single' };
        gridConfig.editing = {
            "mode":        'row',
            "allowAdding": this.isGridEditable.bind(this)
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
            let keys: DmDocumentResultDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.smRowData = e.component.getSelectedRowsData()[0];
                if (this.smRowData) {
                    super.setHeaderInfo(this.smRowData);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.smRowData = e.selectedRowsData[0];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (e.data.dmsn === undefined) {
                    return;
                }
                if (gridDoubleClick(e)) {
                    this.validationBeforeDownload(e);
                }
            }
        };

        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
            let dmDocumentSaveRequestDTO: DmDocumentSaveRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "dmsn":         e.data.dmsn,
                "siteCode":     this.domain.currentSiteCode,
                "supplier":     this.domain.currentSupplierNumber
            };

            this.smAssociatedDocumentsService.deleteGDmVendorRel(dmDocumentSaveRequestDTO).subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
                $log.info('row deleted');
            });
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("businessUnit", "allowEditing", false);
            e.data.docAuthor = this.userData.loginId;
            e.component.columnOption("docAuthor", "allowEditing", false);
            e.data.owner = this.userData.loginId;
            e.component.columnOption("owner", "allowEditing", false);
            e.data.dateModified = new Date();
            e.component.columnOption("dateModified", "allowEditing", false);
            e.data.dmStatus = 'REL';
            e.component.columnOption("dmStatus", "allowEditing", false);
            e.data.dmTypeCode = 'DM';
            e.component.columnOption("dmTypeCode", "allowEditing", false);

            e.data.dmsn = undefined;
            // this.newRow = e.data;
            // this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            // this.newRow.siteCode = this.domain.currentSiteCode;
            // this.newRow.isSmCreating = 'T';
            // this.newRow.isSmUpdating = 'F';
            // this.newRow.srAssociatedDocumentsStatusPk = null;

            // this.newRow.dateModified = this.newRow.dateModified ? dateToFrmtDateDetailedWithoutAmPm(this.newRow.dateModified) : null;
            e.component.saveEditData();
        };

        gridConfig.onRowInserting = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.dmsn === undefined) {
                this.showMessageBox("Invalid DMSN", MESSAGE_DIALOG_BOX.OK);
                e.cancel = true;
            } else {
                this.validateDmsn(e.data.dmsn);
            }
        };
        gridConfig.onRowInserted = (e) => {
            $log.info('onRowInserted', e);
            this.loadSMAssociatedDocumentsGrid();
        };

        gridConfig.onRowUpdating = (e) => {
            $.each(e, function (index, col) {
                if (col.dataField === 'hostOrganization') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": this.hostOrganizationList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'pfCode',
                        "displayExpr": 'pfCode'
                    };
                }
            });
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.dmStatus != 'REL') {
                    $(e.rowElement).addClass('tip-gray-background');
                }
            }
        };
        gridConfig.stateStoring = this.smAssociatedDocumentsGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smAssociatedDocumentsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validationBeforeDownload(e): void {
        let params: DmTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmType":       e.data.dmTypeCode
        };
        this.smAssociatedDocumentsService.getDmType(params).subscribe(data => {
            $log.info('DMType Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.downloadFile(e.data);
            }
        });
    }

    loadSMAssociatedDocumentsGrid(): void {
        let associatedDocumentsRequestDTO: DmDocumentRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber,
            "siteCode":       this.domain.currentSiteCode
        };
        this.smAssociatedDocumentsService.getDmDocumentList(associatedDocumentsRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.smAssociatedDocumentsGridData = [];
                data.resultList.forEach(element => {
                    let index: number = this.smAssociatedDocumentsGridData.findIndex(obj => obj.dmsn === element.dmsn);
                    if (index === -1) {
                        this.smAssociatedDocumentsGridData.push(element);
                    } else {
                        if (element.associatedSupplier === this.domain.currentSupplierNumber) {
                            this.smAssociatedDocumentsGridData[index] = element;
                        }
                    }
                });
            }
        });
    }

    validateDmsn(dmsn: number): void {
        if (dmsn === undefined) {
            this.showMessageBox("Invalid DMSN", MESSAGE_DIALOG_BOX.OK);
            this.loadSMAssociatedDocumentsGrid();
            return;
        }

        let associatedDocumentsRequestDTO: DmDocumentRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmsn
        };
        this.smAssociatedDocumentsService.getDmDocument(associatedDocumentsRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                $log.info("validated dmsn:" + dmsn + ' -- ' + data);
                if (!data.success) {
                    this.showMessageBox("Invalid DMSN", MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.addVendorRel(dmsn);
                }
                this.loadSMAssociatedDocumentsGrid();
            }
        });
    }

    addVendorRel(dmsn: number): void {
        let associatedDocumentsRequestDTO: DmDocumentSaveRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmsn,
            "siteCode":     this.domain.currentSiteCode,
            "supplier":     this.domain.currentSupplierNumber,
            "dateModified": this.getCurrentDate()
        };
        this.smAssociatedDocumentsService.addGDmVendorRel(associatedDocumentsRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                if (data.message == "DUPLICATE_DM_DOCUMENT_FOR_SUPPLIER") {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
            } else {
                $log.info("created associated document for dmsn:" + dmsn);
            }
            this.loadSMAssociatedDocumentsGrid();
        });
    }

    getCurrentDate(): string {
        let currentDate: Date = new Date();
        let frmtDate: string = dateToFrmtDateDetailedWithoutAmPm(currentDate, true);
        return frmtDate;
    }

    clickDelete(): void {
        $log.info('clickDelete');
        this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                let dataGrid: dxDataGrid = this.smAssociatedDocumentsGrid.getGridInstance();
                let rowKeys: DmDocumentResultDTO[] = dataGrid.getSelectedRowKeys();
                rowKeys.forEach(key => {
                    let index: number = dataGrid.getRowIndexByKey(key);
                    dataGrid.deleteRow(index);
                });
            }
        });
    }

    clickAdd(): void {
        $log.info('clickAdd');
        this.smAssociatedDocumentsGrid.getGridInstance().addRow();
    }

    openDmDocumentFindForm(): void {
        this.dmDocumentFindForm.loadComponent().then(element => {
            element.showFindForm(this, null);
        });
    }

    selectDmDocumentFind(selectedRows: DMDocumentDTO[]): void {
        if (selectedRows?.length > 0 && selectedRows[0].dmsn) {
            this.addVendorRel(selectedRows[0].dmsn);
        }
    }

    showDocumentByRowIndex(rowIndex: number): void {
        let dataGrid: dxDataGrid = this.smAssociatedDocumentsGrid.getGridInstance();
        let rows: Row<DmDocumentResultDTO, DmDocumentResultDTO>[] = dataGrid.getVisibleRows();
        let clickedRowData: Row<DmDocumentResultDTO, DmDocumentResultDTO> = rows[rowIndex];
        if (clickedRowData && clickedRowData.data) {
            this.downloadFile(clickedRowData.data);
        }
    }

    downloadFile(data: DmDocumentResultDTO): void {
        let downloadFileParams: any = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filename;
        downloadFileParams.businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        downloadFileParams.useDmDocument = true;
        // downloadFileParams._csrf = this.xsrf;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
    }

    initSubmitDocument(): void {
        let params: DmTypeListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };

        this.smAssociatedDocumentsService.getDmTypeList(params).subscribe(data => {
            $log.info('dmTypeList: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.smDocumentsSubmittal.dmTypeList = data.dmTypeList;
                showModal('#submitDocument');
                this.initViewOnlyDocSubmittal = true;
            }
        });
    }

    getDmType(): void {
        if (this.smDocumentsSubmittal.selectedDmType && (this.smDocumentsSubmittal.lastDmType != this.smDocumentsSubmittal.selectedDmType)) {
            this.smDocumentsSubmittal.lastDmType = this.smDocumentsSubmittal.selectedDmType;
            this.clearDocumentSubmitData();
            let params: DmTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "dmType":       this.smDocumentsSubmittal.selectedDmType.dmTypeCode
            };

            this.smAssociatedDocumentsService.getDmType(params).subscribe(data => {
                $log.info('dmTypeList: ', data);
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.initViewOnlyDocSubmittal = false;
                    if (data.dmType.autoLinkDoc == 'R') {
                        this.enableReceiverNumFindForm = true;
                        this.enablePoNumberFindForm = false;
                        this.typeCodeNotR = false;
                        this.typeCodeNotP = true;
                    } else if (data.dmType.autoLinkDoc == 'P') {
                        this.enableReceiverNumFindForm = false;
                        this.enablePoNumberFindForm = true;
                        this.typeCodeNotR = true;
                        this.typeCodeNotP = false;
                    } else {
                        this.enableReceiverNumFindForm = false;
                        this.enablePoNumberFindForm = false;
                        this.typeCodeNotR = true;
                        this.typeCodeNotP = true;
                    }
                    this.smDocumentsSubmittal.dmTypeDesc = data.dmType.typeDesc;
                }
            });
        }
    }

    openReceiverFindForm(): void {
        this.receiverFindForm.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }

    receiverFindFormGridClickOK(selectedRows: ReceiverFindFormEvent): void {
        if (selectedRows?.length > 0 && selectedRows[0].receiverNum) {
            this.smDocumentsSubmittal.receiverNum = selectedRows[0].receiverNum;
        }
    }

    insertPoNumber(): void {
        this.poNumberFindForm.loadComponent().then(element => {
            element.showFindForm(this, true);
        });
    }

    poNumberFindFormGridClickOK(selectedRows: PoNumberFindFormEvent): void {
        if (selectedRows?.length > 0) {
            this.smDocumentsSubmittal.poNumber = selectedRows[0].poNumber;
            this.smDocumentsSubmittal.poLineNum = selectedRows[0].poLine;
            this.smDocumentsSubmittal.poReleaseNum = selectedRows[0].releaseNum;
        }
    }

    getDocumentsSubmittalListGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.smDocumentsSubmittalGridContainer); ////Load default config from Grid Component
        gridConfig.columns = this.smAssociatedDocumentsService.getDocumentsSubmittalListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onContentReady = (e) => {
            $log.info('submittalList onContentReady', e);
        };
        return gridConfig;
    }

    cancelDocumentSubmit(): void {
        this.clearDocumentSubmitData();
        hideModal('#submitDocument');
    }

    clearDocumentSubmitData(): void {
        this.smDocumentsSubmittal.receiverNum = "";
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
        this.smDocumentsSubmittal.dmTypeDesc = "";
        this.attachedDocuments = [];
        this.smDocumentsSubmittalGridData = [];
        this.disableSubmitBtn = true;
    }

    selectFiles(): void {
        if (this.inputElem == null) {
            this.inputElem = document.createElement("INPUT");
            this.inputElem.setAttribute("type", "file");
            this.inputElem.setAttribute("ng-model", "file");
            this.inputElem.setAttribute("multiple", "true");
            this.inputElem.addEventListener('change', function (evt) {
                let selectedFiles: any = evt.target.files;
                this.fileRef = selectedFiles;
                this.loadFileNames();
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
            }, false);
        }
        this.inputElem.click();
    }

    loadFileNames(): void {
        if (!this.fileRef) {
            return;
        }
        this.attachedDocuments = [];
        Array.prototype.forEach.call(this.fileRef, fileObj => {
            this.attachedDocuments.push({
                "file":               fileObj,
                "filename":           fileObj.name,
                "documentStoredAs":   "P",
                "businessUnit":       this.userData.businessUnit,
                "supplier":           this.domain.currentSupplierNumber,
                "siteCode":           this.domain.currentSiteCode,
                "docTitle":           fileObj.name,
                "documentIdentifier": "",
                "documentRevision":   "",
                "dmReferenceDoc":     ""
            });
        });
        this.fileCheckDone();
        this.disableSubmitBtn = false;
    }

    fileCheckDone(): void {
        $log.info("fileCheckDone: ", this.attachedDocuments);
        this.smDocumentsSubmittalGridData = this.attachedDocuments;
        setTimeout(() => {
            this.smDocumentsSubmittalGrid.getGridInstance().clearSorting();
        }, 0);
    }

    submitAttachedDocs(): void {
        this.saveAttachedDocs(this.smDocumentsSubmittalGridData[0]);
    }

    saveAttachedDocs(params: any): void {
        // set visible/changeable screen values (may have changed since table load)
        
        if (params) {
            let promise: Promise<any> = Promise.resolve(true);
            if (!params.dmrsn) {
                promise = this.uploadDmDocumentFileAndGetUploadedFileInfo(params.file).then(data => {
                    if (data.message) {
                        this.showMessageBox('ERROR_UPLOADING_FILES', MESSAGE_DIALOG_BOX.OK);
                    } else {
                        params.dmrsn = data.dmrsn;
                    }
                });
            }
            Promise.all([ promise ]).then(() => {
                params.dmTypeCode = this.smDocumentsSubmittal.selectedDmType.dmTypeCode;
                params.poNumber = this.smDocumentsSubmittal.poNumber;
                params.poLine = this.smDocumentsSubmittal.poLineNum;
                params.releaseNum = this.smDocumentsSubmittal.poReleaseNum;
                params.receiverNum = this.smDocumentsSubmittal.receiverNum;
                params.supplier = this.domain.currentSupplierNumber;
                params.siteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : (this.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? this.userData.businessUnitObj.defaultSiteCode : "");
                this.smAssociatedDocumentsService.addDmDocument(params).subscribe(data => {
                    $log.info('attachmentDocs: ', data);
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        if (data.message == "PO_SET_VALID_REQUIRED") {
                            this.clearPoData();
                        }
                        if (data.message == "RECEIVER_REQUIRED") {
                            this.clearReceiverData();
                        }
                    } else {
                        this.smDocumentsSubmittalGridData.shift();
                        if (this.smDocumentsSubmittalGridData.length == 0 || !this.smDocumentsSubmittalGridData[0].supplier) {
                            //clear all field, close model and update Associated Doc grid
                            this.clearDocumentSubmitData();
                            hideModal('#submitDocument');
                            this.loadSMAssociatedDocumentsGrid();
                        } else {
                            //pass next obj from array
                            this.saveAttachedDocs(this.smDocumentsSubmittalGridData[0]);
                        }
                    }
                });
            });
        }
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file: any, documentStoredAs: string = 'P'): Promise<DmCreateAttachmentWithoutContentDTO> {
        let businessUnit: string = this.domain.currentSupplier.businessUnit;
        return firstValueFrom(this.smAssociatedDocumentsService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs, businessUnit));
    }

    clearPoData(): void {
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
    }

    clearReceiverData(): void {
        this.smDocumentsSubmittal.receiverNum = "";
        this.smDocumentsSubmittal.poNumber = "";
        this.smDocumentsSubmittal.poLineNum = "";
        this.smDocumentsSubmittal.poReleaseNum = "";
    }

    disableDeleteButton(): boolean {
        return !(this.smAssociatedDocumentsGridData && this.smAssociatedDocumentsGridData.length > 0) || (this.smRowData && this.domain.currentSupplierNumber != this.smRowData.associatedSupplier && this.smRowData.allowViewFromPortal === 'T');
    }

    // cleanup(eventType, event): boolean {
    //     $log.info("cleanup eventType =" + eventType);
    //     let doLogout: boolean = true;
    //     switch (eventType) {
    //         case "messageHandler":
    //             super.cleanup();
    //             doLogout = false;
    //             break;
    //         case "stateChange":
    //             if (event) {
    //                 ////Need to show warning when user wants to navigate to different screen without creating a DM
    //                 if (!this.hasSavedAttachmentBars) {
    //                     this.goingToStateWithoutSaving = super.getGoingToState();
    //                     event.preventDefault();
    //                     doLogout = false;
    //                     saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
    //                         this.hasSavedAttachmentBars = true;
    //                         this.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
    //                     });
    //                     break;
    //                 }
    //             }
    //             super.cleanup();
    //             $log.info("goingtostate=", super.getGoingToState());
    //             doLogout = false;
    //             break;
    //         case "unloadHandler": {
    //             super.cleanup("unloadHandler");
    //             break;
    //         }
    //         case "tip:logout":
    //             super.cleanup();
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }
}