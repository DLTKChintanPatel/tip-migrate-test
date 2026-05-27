import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { LoginIdDetailsService } from "./loginIdDetails.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { CountryCodeFindFormComponent, CountryCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import { AcIdCountryCodeRelAuditDTO } from "src/sm_client/app/common/dataservice/dto/acIdCountryCodeRelAuditDTO.model";
import { AcIdsDTO } from "src/sm_client/app/common/dataservice/dto/acIdsDTO.model";
import { AcIdAssociationAudit } from "src/sm_client/app/common/dataservice/domain/acIdAssociationAudit.model";
import { GCountryCode } from "src/sm_client/app/common/dataservice/domain/gCountryCode.model";
import { AcIdAssociation } from "src/sm_client/app/common/dataservice/domain/acIdAssociation.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomSanitizer } from "@angular/platform-browser";
import { LoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdRequestDTO.model";
import { Router } from '@angular/router';

@Component({
    selector: 'login-id-details',
    templateUrl: './loginIdDetails.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxCheckBoxModule,
        FormsModule,
        GridComponent,
        TipInfoDrilldownComponent,
        CountryCodeFindFormComponent
    ],
})
export class LoginIdDetailsComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    loginIdCountryCodeListGridContainer: string;
    loginIdCountryCodeListGenericName: string;
    loginIdCountryCodeListGridHelper: GridHelper;
    countryCodeDataGrid = viewChild.required<GridComponent>('loginIdCountryCodeListGrid');
    loginIdCountryCodeGridConfig = signal<TipGridConfig<GCountryCode>>(null);

    loginIdAssociationListGridContainer: string;
    loginIdAssociationListGenericName: string;
    loginIdAssociationListGridHelper: GridHelper;
    loginIdAssociationDataGrid = viewChild.required<GridComponent>('loginIdAssociationListGrid');
    loginIdAssociationGridConfig = signal<TipGridConfig<AcIdAssociation>>(null);

    loginIdCountryCodeAuditTrailListGridContainer: string;
    loginIdCountryCodeAuditTrailListGenericName: string;
    countryCodeAuditTrailListGridHelper: GridHelper;
    countryCodeAuditTrailDataGrid = viewChild.required<GridComponent>('loginIdCountryCodeAuditTrailListGrid');
    loginIdCountryCodeAuditTrailListGridConfig = signal<TipGridConfig<AcIdCountryCodeRelAuditDTO>>(null);

    loginIdAuditTrailListGridContainer: string;
    loginIdAuditTrailListGenericName: string;
    loginIdAuditTrailGridHelper: GridHelper;
    loginIdAuditTrailDataGrid = viewChild.required<GridComponent>('loginIdAuditTrailListGrid');
    loginIdAuditTrailListGridConfig = signal<TipGridConfig<AcIdsDTO>>(null);

    loginIdAssociationAuditTrailListGridContainer: string;
    loginIdAssociationAuditTrailListGenericName: string;
    associationAuditTrailGridHelper: GridHelper;
    associationAuditTrailDataGrid = viewChild.required<GridComponent>('loginIdAssociationAuditTrailListGrid');
    loginIdAssociationAuditTrailListGridConfig = signal<TipGridConfig<AcIdAssociationAudit>>(null);

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownViewChild = viewChild(TipInfoDrilldownComponent);

    digSignatureAttachmentComponent = viewChild.required<TipAttachmentBarComponent>("digitalSignatureAttachment");

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();
    countryCodeFindFormViewChild = viewChild(CountryCodeFindFormComponent);

    isScreenReadOnly: boolean;
    loginIdCountryCodeGridCanEdit: boolean;

    loginIdCountryCodeAuditTrailGridCanEdit: boolean;
    loginIdCountryCodeAuditTrailGridData = signal<AcIdCountryCodeRelAuditDTO[]>([]);
    qyeryButton: boolean;
    loginIdAuditTrailGridCanEdit: boolean;
    loginIdAuditTrailGridData = signal<AcIdsDTO[]>([]);
    loginIdAssociationAuditTrailGridCanEdit: boolean;
    loginIdAssociationAuditTrailGridData = signal<AcIdAssociationAudit[]>([]);
    selectedAssociation: AcIdAssociation;

    constructor(public loginIdDetailsService: LoginIdDetailsService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService,public domSanitizer: DomSanitizer, router: Router) {
        super("loginIdDetails", loginIdService, domain, tipSharedService, router);

        effect(() => {
            const component = this.infoDrillDownViewChild();
            if (component) {
                this.infoDrillDown.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.countryCodeFindFormViewChild();
            if (component) {
                this.countryCodeFindForm.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.initiate();

        this.subscribeToEventQueueService(this.domain, 'CANCEL_EDIT_MODE', () => {
            const detail = this.domain.currentSelectedLoginIdDetail();
            const record = this.domain.currentSelectedLoginIdRecord();
            if (!detail.loginid || record.loginid != detail.loginid) {
                this.loadLoginIdDetails();
            }
            this.refreshDigitalSignature();
        });

        this.subscribeToEventQueueService(this.domain, 'LOGIN_ID_RECORD_CHANGED', () => {
            this.loadLoginIdDetails();
        });
    }

    ngAfterViewInit(): void {

        this.setCountryCodeListGrid();
        this.setAssociationListGrid();
        this.setCountryCodeAuditTrailGrid();
        this.setLoginIdAuditTrailGrid();
        this.setAssociationAuditTrailGrid();
        this.initAttachmentBars();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setCountryCodeListGrid() {
        this.loginIdCountryCodeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER;
        this.loginIdCountryCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME;
        this.loginIdCountryCodeListGridHelper = new GridHelper(this.angularDataService, this.loginIdCountryCodeListGridContainer, this.loginIdCountryCodeListGenericName, this.countryCodeDataGrid().getGridInstance());
        this.loginIdCountryCodeGridConfig.set(this.getCountryCodeGridConfig());
    }

    setAssociationListGrid() {
        this.loginIdAssociationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ASSOCIATION_LIST_GRID_CONTAINER;
        this.loginIdAssociationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ASSOCIATION_LIST_GENERIC_NAME;
        this.loginIdAssociationListGridHelper = new GridHelper(this.angularDataService, this.loginIdAssociationListGridContainer, this.loginIdAssociationListGenericName, this.loginIdAssociationDataGrid().getGridInstance());
        this.loginIdAssociationGridConfig.set(this.getAssociationGridConfig());
    }

    setCountryCodeAuditTrailGrid() {
        this.loginIdCountryCodeAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.loginIdCountryCodeAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GENERIC_NAME;
        this.countryCodeAuditTrailListGridHelper = new GridHelper(this.angularDataService, this.loginIdCountryCodeAuditTrailListGridContainer, this.loginIdCountryCodeAuditTrailListGenericName, this.countryCodeAuditTrailDataGrid().getGridInstance());
        this.loginIdCountryCodeAuditTrailListGridConfig.set(this.getCountryCodeAuditTrailGridConfig());
    }

    setLoginIdAuditTrailGrid() {
        this.loginIdAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.loginIdAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_AUDIT_TRAIL_LIST_GENERIC_NAME;
        this.loginIdAuditTrailGridHelper = new GridHelper(this.angularDataService, this.loginIdAuditTrailListGridContainer, this.loginIdAuditTrailListGenericName, this.loginIdAuditTrailDataGrid().getGridInstance());
        this.loginIdAuditTrailListGridConfig.set(this.getLoginIdAuditTrailGridConfig());
    }

    setAssociationAuditTrailGrid() {
        this.loginIdAssociationAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.loginIdAssociationAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GENERIC_NAME;
        this.associationAuditTrailGridHelper = new GridHelper(this.angularDataService, this.loginIdAssociationAuditTrailListGridContainer, this.loginIdAssociationAuditTrailListGenericName, this.associationAuditTrailDataGrid().getGridInstance());
        this.loginIdAssociationAuditTrailListGridConfig.set(this.getAssociationAuditTrailGridConfig());
    }

    initiate() : void {
        this.isScreenReadOnly = false;
        this.setMenuItemAccess("ACtsFormView319");
        if (this.userData.menuAccessMap.ACtsAccessControlPrivileges319 && this.userData.menuAccessMap.ACtsAccessControlPrivileges319.accessType == "E") {
            if (this.userData.menuAccessMap.ACtsAccessControlPrivileges319 && this.userData.menuAccessMap.ACtsAccessControlPrivileges319.accessType == "E" && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit == 0) {
                this.isScreenReadOnly = false;
            }
        } else {
            this.isScreenReadOnly = true;
        }

        const detail = this.domain.currentSelectedLoginIdDetail();
        const record = this.domain.currentSelectedLoginIdRecord();
        if (!detail.loginid || record.loginid != detail.loginid) {
            this.loadLoginIdDetails();
        }

        this.loginIdCountryCodeGridCanEdit = false;

    }

    refreshDigitalSignature() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        this.domain.digitalSignatureAttachmentSettings.attachmentGrp = detail.attachmentGrpSignature;
        this.getDigitalSignatureImage();
    }

    initAttachmentBars() {
        this.domain.digitalSignatureAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "AC",
            "canInsertAttachment":    true,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "???",
            "attachmentGrp":          0,
            "viewingDoc":             true,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "invalidFileMessage":     this.lang().PLEASE_SELECT_VALID_IMAGE_FILE
        };

        this.setupAttachBars(this.domain.digitalSignatureAttachmentSettings);
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.loginid != null && detail.attachmentGrpSignature) {
            this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
            this.domain.digitalSignatureAttachmentSettings.attachmentGrp = detail.attachmentGrpSignature;
        }
        this.domain.digitalSignatureAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly();
        this.domain.allAttachmentBarComponents = [ this.digSignatureAttachmentComponent() ];
        this.domain.allAttachmentSettings = [ this.domain.digitalSignatureAttachmentSettings ];
    }

    saveDigitalSignatureAttachment(attachmentGrp: number) {
        this.loginIdDataChenged();
        this.domain.currentSelectedLoginIdDetail.update(detail => ({...detail, attachmentGrpSignature: attachmentGrp}));
        this.getDigitalSignatureImage();
    }

    loginIdDataChenged() {
        this.domain.loginIdDataModified = true;
        this.dataModified();
        // Sync header data when login ID or personnel ID changes during creation/editing
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail) {
            this.updateHeaderInfo({
                loginid: detail.loginid,
                personnelId: detail.personnelId
            });
        }
    }

    countryCodeDataChanged() {
        this.domain.countryCodeDataModified = true;
        this.dataModified();
    }

    getCountryCodeGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdCountryCodeListGridContainer);
        gridConfig.columns = this.loginIdDetailsService.getCountryCodeColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 245;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.domain.loginIdCountryCodeGridData().length > 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.onRowUpdated = (e) =>{
            this.countryCodeDataChanged();
        };

        gridConfig.stateStoring = this.loginIdCountryCodeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdCountryCodeListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openModifyPassword() {
        this.domain.dispatchEvent('MODIFY_PASSWORD');
    }

    countryCodeAuditTrail() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.loginid) {
            this.loginIdCountryCodeAuditTrailGridCanEdit = false;
            this.loginIdCountryCodeAuditTrailGridData.set([]);
            this.qyeryButton = false;
            let params: LoginIdRequestDTO = {
                "loginid": detail.loginid
            };
            showModal("#loginIdCountryCodeAuditTrailModal");
            this.loginIdDetailsService.getLoginIdCountryCodeAuditTrail(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    hideModal("#loginIdCountryCodeAuditTrailModal");
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loginIdCountryCodeAuditTrailListGridConfig.set(this.getCountryCodeAuditTrailGridConfig());
                    if (data.acIdCountryCodeRelAuditList) {
                        this.loginIdCountryCodeAuditTrailGridData.set(data.acIdCountryCodeRelAuditList);
                    } else {
                        this.loginIdCountryCodeAuditTrailGridData.set([]);
                    }
                }
            });
        }
    }

    loginIdAuditTrail() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.loginid) {
            this.loginIdAuditTrailGridCanEdit = false;
            this.loginIdAuditTrailGridData.set([]);
            this.qyeryButton = false;
            let params: LoginIdRequestDTO = {
                "loginid": detail.loginid
            };
            showModal("#loginIdAuditTrailModal");
            this.loginIdDetailsService.getLoginIdAuditTrail(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    hideModal("#loginIdAuditTrailModal");
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loginIdAuditTrailListGridConfig.set(this.getLoginIdAuditTrailGridConfig());
                    if (data.acIdsAuditList) {
                        this.loginIdAuditTrailGridData.set(data.acIdsAuditList);
                    } else {
                        this.loginIdAuditTrailGridData.set([]);
                    }
                }
            });
        }
    }

    createNewCountryCode() {
        this.countryCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    countryCodeFindFormGridClickOK(selectedRow: CountryCodeFindFormEvent) {
        if (selectedRow && selectedRow[0].countryCode) {
            let countryCodeItem = selectedRow[0];
            const currentData = this.domain.loginIdCountryCodeGridData();
            if (currentData.filter(data => data.countryCode === countryCodeItem.countryCode).length > 0) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().DUPLICATE_COUNTRY_CODE_EXISTS, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.deletedCountryCodeList.findIndex(item => item.countryCode === countryCodeItem.countryCode);
                if (index > -1) {
                    this.domain.deletedCountryCodeList.splice(index, 1);
                } else {
                    this.domain.addedCountryCodeList.push(countryCodeItem);
                }
                this.domain.loginIdCountryCodeGridData.update(data => [...data, countryCodeItem]);
                this.countryCodeDataChanged();
            }
        }
    }

    deleteCountryCode() {
        let dataGrid = this.countryCodeDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let index = this.domain.addedCountryCodeList.findIndex(item => item.countryCode === selectedRows[0].countryCode);
        if (index > -1) {
            this.domain.addedCountryCodeList.splice(index, 1);
        } else {
            this.domain.deletedCountryCodeList.push(selectedRows[0]);
        }
        this.domain.loginIdCountryCodeGridData.update(data =>
            data.filter(item => item.countryCode !== selectedRows[0].countryCode)
        );
        this.countryCodeDataChanged();
    }

    commentTextUpdated() {
        this.domain.currentSelectedLoginIdDetail.update(detail => ({...detail, acIdsCommentTextUpdated: true}));
        this.loginIdDataChenged();
    }

    showClearFailedLoginConfirmation() {
        let message = this.lang().CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION ? this.lang().CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION : 'CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION';
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clearFailedLoginCount();
                }
            });
    }

    clearFailedLoginCount() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        let params: LoginIdRequestDTO = {
            "loginid": detail.loginid
        };
        this.loginIdDetailsService.clearFailedLoginCount(params).subscribe(data => {
            if (data.success) {
                this.domain.currentSelectedLoginIdDetail.update(d => ({...d, failedLogins: 0}));
            } else {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getCountryCodeAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdCountryCodeAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdDetailsService.getCountryCodeAuditTrailGridColumns(this.lang());
      
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.countryCodeAuditTrailListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.countryCodeAuditTrailListGridHelper.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.loginIdCountryCodeAuditTrailGridData().length > 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        return gridConfig;
    }

    getLoginIdAuditTrailGridConfig(this) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdDetailsService.getLoginIdAuditTrailGridColumns(this.lang());
  
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.loginIdAuditTrailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdAuditTrailGridHelper.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.loginIdAuditTrailGridData().length > 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        return gridConfig;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            const detail = this.domain.currentSelectedLoginIdDetail();
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   detail.dfltBusinessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    associationDataChanged() {
        this.domain.associationDataModified = true;
        this.dataModified();
    }

    getAssociationGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdAssociationListGridContainer);
        gridConfig.columns = this.loginIdDetailsService.getAssociationGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 245;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.domain.loginIdAssociationGridData().length > 0) {
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.selectedAssociation;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    // TODO: Fix hlog usage - $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    this.selectedAssociation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.selectedAssociation], false);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                this.selectedAssociation = e.data;
            }
            if (e.rowIndex >= 0) {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onEditorPreparing =  (e) => {
            if (e.parentType === "dataRow" && (e.dataField === "associationType" || e.dataField === "association")) {
                let currentRow = e.row.data;
                e.editorOptions.readOnly = !!currentRow?.acIdAssociationPk;
                const valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = (args) => {
                    // Mutate row data directly here (in addition to DX's own setCellValue path)
                    // so that by the time save-button click runs validation, lastRow.association
                    // is already set — blur fires synchronously before click, so this lands first.
                    if (e.dataField === "association" && currentRow) {
                        currentRow.association = args.value ? String(args.value).toUpperCase() : args.value;
                    }
                    this.associationDataChanged();
                    valueChangedSuper(args);
                };
            }
        };

        gridConfig.onEditingStart = (e) => {
            e.cancel = !!e.data?.acIdAssociationPk;
        }

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };

        gridConfig.stateStoring = this.loginIdAssociationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdAssociationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    override validateAssociationData() {
        const grid = this.loginIdAssociationDataGrid()?.getGridInstance();
        if (grid) {
            grid.closeEditCell();
        }
        return super.validateAssociationData();
    }

    createNewAssociation() {
        let warningMessage = this.domain.validateAssociationRowData();
        if (!warningMessage) {
            let grid = this.loginIdAssociationDataGrid().getGridInstance();
            grid.saveEditData().then(() => {
                const detail = this.domain.currentSelectedLoginIdDetail();
                let newRow: any = {};
                newRow.logId = detail.loginid;
                this.domain.loginIdAssociationGridData.update(data => [...data, newRow]);
                this.domain.addedAssociationList.push(newRow);
                this.associationDataChanged();
                this.selectedAssociation = newRow;
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[warningMessage], this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    deleteAssociation() {
        let grid = this.loginIdAssociationDataGrid().getGridInstance();
        let selectedRow = grid.getSelectedRowsData() && grid.getSelectedRowsData()[0];
        if (selectedRow) {
            if (!selectedRow.acIdAssociationPk) {
                // New (in-memory) row — drop from addedAssociationList; do NOT send to
                // backend as a delete (it was never saved, so getLoginAssociation would
                // return null and the server would NPE on setDateModified).
                const index = this.domain.addedAssociationList.findIndex(x =>
                    x === selectedRow ||
                    (x.association == selectedRow.association && x.associationType == selectedRow.associationType));
                if (index > -1) {
                    this.domain.addedAssociationList.splice(index, 1);
                }
            } else {
                this.domain.deletedAssociationList.push(selectedRow);
            }

            const currentData = this.domain.loginIdAssociationGridData();
            const dataIndex = currentData.findIndex(x => x.association == selectedRow.association
                            && x.associationType == selectedRow.associationType);

            this.domain.loginIdAssociationGridData.update(data =>
                data.filter((_, i) => i !== dataIndex)
            );
            this.associationDataChanged();

            const newLength = this.domain.loginIdAssociationGridData().length;
            grid.selectRowsByIndexes([newLength > dataIndex ? dataIndex : dataIndex - 1]);
            this.selectedAssociation = grid.getSelectedRowsData() && grid.getSelectedRowsData()[0];
        }
    }

    associationAuditTrail() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.loginid) {
            this.loginIdAssociationAuditTrailGridCanEdit = false;
            this.loginIdAssociationAuditTrailGridData.set([]);
            this.qyeryButton = false;
            let params: LoginIdRequestDTO = {
                "loginid": detail.loginid
            };
            showModal("#loginIdAssociationAuditTrailModal");
            this.loginIdDetailsService.getLoginIdAssociationAuditTrail(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    hideModal("#loginIdAssociationAuditTrailModal");
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loginIdAssociationAuditTrailGridData.set(data.associationAuditRecords || []);
                    this.associationAuditTrailDataGrid().getGridInstance().selectRowsByIndexes([0]);
                }
            });
        }
    }

    getAssociationAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdAssociationAuditTrailListGridContainer);
        gridConfig.columns = this.loginIdDetailsService.getAssociationAuditTrailGridColumns(this.lang());
      
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;

        gridConfig.stateStoring = this.associationAuditTrailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.associationAuditTrailGridHelper.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.loginIdAssociationAuditTrailGridData().length > 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        return gridConfig;
    }

    textBoxValueChange(event: any) {
        if (event.event) {
            this.loginIdDataChenged();
        }

    }

    getImage() {
        return this.domSanitizer.bypassSecurityTrustUrl(this.domain.digitalSignatureImageSrc);

    }

}// Missing CommonModule export
