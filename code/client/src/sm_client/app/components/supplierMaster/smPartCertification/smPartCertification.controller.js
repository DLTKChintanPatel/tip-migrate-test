// LINT_TAG 7D838752BB32A118BAFEE99AE4DB4562B6BFBF1708D94F5FDC04966514124A06
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridAddRow, gridGetSelectedRowKeys, getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class SmListController extends SupplierMasterController {
    constructor(smPartCertificationService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('smPartCertification', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.domain = suppliermasterdomain;
        this.smPartCertificationService = smPartCertificationService;
        this.smPartCertificationGridContainer = 'smPartCertificationGridContainer';
        this.smPartCertificationGenericName = this.enums.SUPPLIER_MASTER_PART_CERT_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.targetRow = null;
        let self = this;
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        if (!this.domain.accessMap.tsPnCertifications7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPnCertifications7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsPnCertifications7");
        }
        this.isSmPartCertiViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmPartCertiViewOnly;
        this.isSkipLotEnabled = false;
        this.pnCertParams = {};
        this.smPartCertificationGridData = [];
        this.getPnCertParams(this.suppliermasterSelectedRow);
        if (this.vari) {
            this.smPartCertificationGridConfig = this.getPartCertGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smPartCertificationGridConfig = self.getPartCertGridConfig(self.vari);
            });
        }

        this.initAttachmentBars();
        this.loadHostOrganizationList();
        this.loadSupplierCertification();

        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmPartCertiViewOnly = !self.userCanEdit;
                if ( self.isSmPartCertiViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }

            if (self.suppliermasterSelectedRow) {
                self.loadSupplierCertification();
            }
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            self.commentAttachSettings.attachmentGrp =   0;
            self.commentText = '';
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmPartCertiViewOnly = !self.userCanEdit;
                if ( self.isSmPartCertiViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }

            if (self.suppliermasterSelectedRow) {
                self.loadSupplierCertification();
            }
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.savePartCertification();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            //self.activate();
        });

        this.applyMenuItemAccess();
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };
        super.setupAttachBars(this.commentAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentAttachSettings ];
    }

    getPartCertGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smPartCertificationService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'cell'
        };

        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': false
        };

        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'partNumber') {
                    // col.lookup = {
                    //     dataSource: [],
                    //     valueExpr: 'partNumber',
                    //     displayExpr: 'partNumber'
                    // }
                    /** Uncomment this code to display find button on cell
                        col.editCellTemplate = function(container, options) {
                            $('<div />').dxButton(
                                    { icon: 'find',
                                    text: '',
                                    type: 'default',
                                    class: 'pull-right',
                                    onClick: function(args) {
                                                self.setPartNumber(args, options);
                                            }
                                    }
                                ).appendTo(container[0]);
                        }
                    */
                }

                if (col.dataField === 'hostOrganization') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.hostOrganizationList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'name',
                        "displayExpr": 'name'
                    };
                }
            });
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            this.gridInstance = getGridInstance(this.smPartCertificationGridContainer);
            e.component.columnOption("skipLotApproved", "visible", this.isSkipLotEnabled);
            if (!this.isSkipLotEnabled) {
                e.component.columnOption("skipLotApproved", "showInColumnChooser", this.isSkipLotEnabled);
            }
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.updateViews();
                this.selectedRowIndex = 0;
            }
        };

        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == "dataRow") {
                if (e.dataField == "partNumber" || e.dataField == "hostOrganization") {
                    e.editorOptions.disabled = !e.row.inserted;
                }
                if (e.dataField == "pnCertRevCode") {
                    e.editorOptions.maxLength = 10;
                    e.editorElement.addClass("uppercase");
                }
                if (e.dataField == "partNumber" || e.dataField == "mfgPartNumber") {
                    e.editorOptions.maxLength = 50;
                    e.editorElement.addClass("uppercase");
                }
            }
            // if (e.parentType == 'dataRow' && e.dataField == 'partNumber') {
            //     $log.info('editorPrepared partNumber');
            //     e.editorName = "dxLookup" ;
            //     let eObj = e;
            //     e.editorOptions.onOpened = function(e){
            //         $(".dx-lookup-search-wrapper .dx-texteditor-input").on('input',function(args){
            //             let partNumber = $(".dx-lookup-search-wrapper .dx-texteditor-input").val();
            //             let params = {
            //                 partNumber: partNumber,
            //                 businessUnit: self.userData.businessUnit
            //             }
            //             self.smPartCertificationService.getPartNumberList(params).then(data =>{
            //                 if(data.message){
            //                     $log.info('error retriving partnumberList', e);
            //                 }
            //                 else{
            //                     eObj.editorOptions.dataSource.store._array = []
            //                     for(let i =0 ;i<data.gItemMasterList.length;i++){
            //                         eObj.editorOptions.dataSource.store.insert(data.gItemMasterList[i])
            //                     }
            //                     eObj.editorOptions.displayExpr = 'partNumber',
            //                     eObj.editorOptions.valueExpr = 'partNumber'
            //                 }
            //             })
            //         });
            //     }
            // }
            // if (e.dataField == "partNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         // self.onStatusCodeChange(args.value);
            //     }
            // }
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (this.gridInstance) {
                let currentRow = gridGetRowIndexByKey(this.smPartCertificationGridContainer, e.key);
                // let currentRow = this.gridInstance.getRowIndexByKey(e.key);
                if (this.selectedRowIndex !== currentRow) {
                    // gridSelectRows(this.smPartCertificationGridContainer, e.key, false);
                }
            }
        };

        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            let selectionMode = getGridInstance(this.smPartCertificationGridContainer).option('selection.mode');
            if (selectionMode != 'multiple') {
                e.component.selectRows(e.key, false);
            }
        };

        gridConfig['onSelectionChanged'] = (e) => {
            let doSave = false;
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.smPartCertificationGridContainer, e.selectedRowsData[0]);
                if ((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
                    let dataGrid = getGridInstance(this.smPartCertificationGridContainer);
                    let hasEditData = dataGrid.hasEditData();
                    doSave = true;
                    gridSaveEditData(this.smPartCertificationGridContainer).then(() => {
                        self.targetRow = e.currentDeselectedRowKeys[0];
                        let promise = self.$q.resolve([]);
                        if (self.targetRow) {
                            promise = saveAttachmentBars(self.domain.allAttachmentBarSettings);
                        }
                        promise.then(() => {
                            self.targetRow = null;
                            self.selectedRowIndex = currentRow;
                            self.savePartCertification(true).then(() => {
                                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                                }
                                this.updateViews();
                            });
                        });
                    });
                }
            }
            if (!doSave) {
                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
                this.updateViews();
            }
        };

        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.loginId = this.userData.loginId;
            e.data.supplierNumber = this.suppliermasterSelectedRow.supplier;
            e.data.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            e.data.skipLotApproved = 'F';
            e.data.changeDate = this.dateToFrmtDate(new Date());
            e.data.certificationFlag = 'F';
            if (this.hostOrganizationList.length == 1) {
                e.data.hostOrganization = this.hostOrganizationList[0].name;
            }
        };

        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            /** Uncomment this code to display find button on cell
                if(!this.allowInsert){
                    //Triggered when part number is selected on find form. N
                    e.cancel = true;
                    if(!this.isPartFindForm){
                        this.allowInsert = true;
                    }
                    return;
                }
             */
            let defer = $.Deferred();
            this.validateNewRow(e, defer);
            e.cancel = defer.promise();
        };

        gridConfig['onRowUpdating'] = (e) =>{
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if ((e.oldData.mfgPartNumber != e.newData.mfgPartNumber)) {
                let params = {
                    "partNumber":    e.oldData.partNumber,
                    "mfgPartNumber": e.newData.mfgPartNumber,
                    "businessUnit":  this.userData.businessUnit
                };
                this.smPartCertificationService.validatePartNumber(params, true).then(data =>{
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                        e.component.cancelEditData();
                    } else {
                        e.cancel = false;
                    }
                });
            } else {
                e.cancel = false;
            }
        };

        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            // this.savePartCertification(true);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            /** Uncomment this code to display find button on cell
                this.allowInsert = true;
                this.isPartFindForm = false;
            */
            this.savePartCertification(true);
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smPartCertificationGridContainer, this.smPartCertificationGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smPartCertificationGridContainer, this.smPartCertificationGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    insertRow() {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {
            this.findPartNumberForm();
        } else {
            gridAddRow(this.smPartCertificationGridContainer);
        }
    }

    /** Uncomment this code to display find button on cell
    setPartNumber(event, newRow) {
        console.log('dataaaaaa ', newRow.data);
        this.selectedPart = newRow.data;
        this.isPartFindForm = true;
        this.gridSelectionMode = 'single';
        if(getGridInstance(this.partListGridContainer)){
            getGridInstance(this.partListGridContainer).option('selection.mode', this.gridSelectionMode);
        }
        this.allowInsert = false;
        angular.element('#partNumberFindForm').modal('show');
    }
    */
    loadSupplierCertification() {
        // if (!this.suppliermasterSelectedRow) {
        //     return;
        // }
        let params = {
            "loginId":                     this.userData.loginId,
            "supplierNumber":              this.domain.currentSupplierNumber,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":                this.domain.supplierBusinessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        // TODO manageSupplierBySiteCode should be from supplier BU, not user BU
        let self = this;
        this.smPartCertificationService.getSMPartCertificationData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    //this.$state.go('error', { "data": self.vari[0][data.message] });
                    this.warningMessage = self.vari[0][data.message];
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smPartCertificationGridData = data.pnCertifications;
                    // this.assingViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView);
                }
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    savePartCertification(hideLoadPanel) {
        $log.info('savePartCertification');
        let request = {
            "loginId":                     this.userData.loginId,
            "businessUnit":                this.userData.businessUnit,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode,
            "partCertifications":          this.smPartCertificationGridData,
            "useInSkipLot":                this.pnCertParams.useInSkipLot,
            "skipLotUseSupplier":          this.pnCertParams.skipLotUseSupplier,
            "skipFrequency":               this.pnCertParams.skipFrequency,
            "qualLotsReq":                 this.pnCertParams.qualLotsReq,
            "overrideDays":                this.pnCertParams.overrideDays
        };
        return this.smPartCertificationService.savePartCertification(request, hideLoadPanel)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                    if (data.messageType == 'INFO' && data.refreshGrid) {
                        this.smPartCertificationGridData = data.pnCertifications;
                    }
                } else {
                    if (data.refreshGrid) {
                        this.smPartCertificationGridData = data.pnCertifications;
                    }
                    this.domain.dataEdited = false;
                }
            });
    }

    updateViews() {
        let row = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.commentAttachSettings.attachmentGrp =   row.pnCertAttachmentGrp;
            this.commentAttachSettings.businessUnit = row.businessUnit;
            // this.selectedRowIndex = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, row);
        }
    }

    updateMemoText(rowData) {
        let commentTextReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.pnCertMtsn,
            "businessUnit": rowData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smPartCertificationService.getMemoText(commentTextReqDto)
                .then(data => {
                    this.commentText = data.text;
                });
        } else {
            this.commentText = '';
        }
        this.commentAttachSettings.isViewOnly = this.isSmPartCertiViewOnly;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmPartCertiViewOnly = true;
        this.gridCanEdit = false;
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smPartCertificationGridContainer);
        return rows[0];
    }

    updateCommentsText() {
        let row = this.getSelectedRow();
        if (row != null) {
            row.commentTextChanged = true;
            row.commentText = this.commentText;
        }
    }

    saveCommentAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.pnCertAttachmentGrp = attachmentGrp;
            this.dataModified();
        }
    }

    dataModified() {
        this.domain.dataEdited = true;
    }

    getPnCertParams(suppliermasterSelectedRow) {
        if (!suppliermasterSelectedRow) {
            return;
        }
        let request = {
            "loginId":                     this.userData.loginId,
            "supplierCategory":            suppliermasterSelectedRow.srCategory,
            "supplierNumber":              suppliermasterSelectedRow.supplier,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        let self = this;
        this.smPartCertificationService.getPnCertParams(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": self.vari[0][data.message] });
                } else {
                    this.pnCertParams = data;
                    this.isSkipLotEnabled = (this.pnCertParams.useInSkipLot == 'T' && this.pnCertParams.skipLotUseSupplier == 'T') ? true : false;
                }
            });
    }

    loadHostOrganizationList() {
        this.hostOrganizationList = [];
        let codeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getHostOrganizationList(codeRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": self.vari[0][data.message] });
                } else {
                    this.buRecord = data.data.buRecord;
                    if (this.buRecord.hostOrganizationAslDefault) {
                        this.hostOrganizationList.push({ "name": this.buRecord.hostOrganizationAslDefault });
                    }
                    if (this.buRecord.hostOrganizationAslEnabled == 'T' && this.buRecord.hostOrganizationAslList) {
                        let secondary = this.buRecord.hostOrganizationAslList.split(";");
                        var new_arr = [];
                        let i = 0;
                        for (i in secondary) {
                            var temp = {};
                            temp.name = secondary[i];
                            new_arr.push(temp);
                        }
                        temp = this.hostOrganizationList.concat(new_arr);
                        this.hostOrganizationList = temp;
                        //hostOrganizationList.push({value: this.buRecord.hostOrganizationAslDefault })
                    }
                    this.hostOrganizationList.sort((a, b) => (a.name > b.name) ? 1 : -1);
                }
            });
    }

    validateNewRow(e, defer) {
        let rowData = e.data;
        this.warningMessage = '';
        if (!rowData.partNumber) {
            this.warningMessage = this.vari[0].PART_CERTIFICATION_BLANK_WARN;
            defer.reject(this.warningMessage);
        } else {
            let params = {
                "partNumber":    rowData.partNumber,
                "mfgPartNumber": rowData.mfgPartNumber,
                "businessUnit":  this.userData.businessUnit
            };
            this.smPartCertificationService.validatePartNumber(params, true).then(data =>{
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    defer.reject(this.warningMessage);
                } else {
                    e.cancel = false;
                    defer.resolve();
                    this.savePartCertification(true);
                }
            });
        }
        // if(!rowData.hostOrganization){
        //     this.warningMessage = this.vari[0].HOST_ORGANIZATION_BLANK_WARN;
        // }
    }

    massUpdatePopup(isMassInsert) {
        if (this.isPartFindForm) {
            var dataGrid = getGridInstance(this.partListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    this.selectedPart.partNumber = keys[dataIndex].partNumber;
                }
            }
            this.isPartFindForm = false;
            return;
        }
        this.isMassInsert = isMassInsert ? isMassInsert : false; //False = Mass update, True = Mass Insert
        this.certificationFlagOptions = [
            { "key": 'T', "value": 'T' },
            { "key": 'F', "value": 'F' }
        ];
        this.selectedCertFlag = '';
        this.clearExistingCertRev = false;
        this.certRevCode = null;
        this.selectedHostOrganization = null;
        angular.element('#massUpdate').modal('show');
    }

    massUpdate() {
        if (this.isMassInsert) {
            this.massInsert();
            return;
        }
        this.massUpdateRecords = [];
        if (this.selectedCertFlag || this.certRevCode || this.clearExistingCertRev) {
            var dataGrid = getGridInstance(this.smPartCertificationGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    keys[dataIndex].certificationFlag = this.selectedCertFlag.value ? this.selectedCertFlag.value : keys[dataIndex].certificationFlag;
                    keys[dataIndex].pnCertRevCode = this.clearExistingCertRev ? "" : (this.certRevCode ? this.certRevCode : keys[dataIndex].pnCertRevCode);
                }
            }
            this.savePartCertification(true);
        }
        // angular.element('#massUpdate').modal('hide');
    }

    toggleSelection() {
        if (this.multipleSelection) {
            getGridInstance(this.smPartCertificationGridContainer).option('selection.mode', 'multiple');
        } else {
            getGridInstance(this.smPartCertificationGridContainer).option('selection.mode', 'single');
        }
    }

    findPartNumberForm() {
        this.gridSelectionMode = 'multiple';
        angular.element('#partNumberFindForm').modal('show');
        angular.element('#fprtQuery').trigger('click');
    }

    getPartListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smPartCertificationService.getPartListGridColumns(this.vari[0]);
        gridConfig['height'] = 300;
        // gridConfig['paging'] = {
        //     pageSize: 5
        // }
        gridConfig['scrolling'] = {
            "mode": 'infinite'
        },
        gridConfig['onRowClick'] = (e) => {
            // if ( gridDoubleClick(e) ) {
            // this.caTypeSelectOKClick();
            // }
        };
        gridConfig['selection'] = {
            "mode": 'single'
        };

        return gridConfig;
    }

    clearPartNumber () {
        this.partNumberToFind = null;
        this.partGroupToFind = null;
        this.commodityCodeToFind = null;
        this.routeCodeToFind = null;
        this.altMfgPartToFind = null;
    }

    findPartNumber () {
        angular.element('#fprtResult').trigger('click');
        if (this.partNumberToFind) {
            this.dataService.addMRUEntry('partNumberMRU', this.partNumberToFind);
        }
        let request = {
            "partNumber":    this.partNumberToFind ? lodash.toUpper(this.partNumberToFind) : null,
            "partGroup":     this.partGroupToFind ? lodash.toUpper(this.partGroupToFind) : null,
            "commodityCode": this.commodityCodeToFind ? lodash.toUpper(this.commodityCodeToFind) : null,
            "routeCode":     this.routeCodeToFind ? lodash.toUpper(this.routeCodeToFind) : null,
            "altMfgPart":    this.altMfgPartToFind ? lodash.toUpper(this.altMfgPartToFind) : null,
            "businessUnit":  this.userData.businessUnit
        };
        this.partListGridContainer = 'partListGridContainer';
        this.partListGridConfig = this.getPartListGridConfig();
        this.partListGridData = [];
        if (getGridInstance(this.partListGridContainer)) {
            getGridInstance(this.partListGridContainer).option('selection.mode', this.gridSelectionMode);
        }
        this.smPartCertificationService.getPartNumberList(request).then(data =>{
            if (data.message) {
                $log.info('error retriving partnumberList', e);
            } else {
                this.partListGridData = data.gItemMasterList;
                getGridInstance(this.partListGridContainer).option('selection.mode', this.gridSelectionMode);
            }
        });
    }

    massInsert() {
        var dataGrid = getGridInstance(this.partListGridContainer);
        var keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                this.initNewRow(keys[dataIndex]);
            }
            this.savePartCertification(true);
        }
    }

    initNewRow(rowData) {
        let newRow = {
            "partNumber":        rowData.partNumber,
            "partDescription":   rowData.partDesc,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.userData.loginId,
            "supplierNumber":    this.suppliermasterSelectedRow.supplier,
            "siteCode":          this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "skipLotApproved":   'F',
            "changeDate":        this.dateToFrmtDate(new Date()),
            "certificationFlag": this.selectedCertFlag.value ? this.selectedCertFlag.value : 'F',
            "pnCertRevCode":     this.clearExistingCertRev ? null : (this.certRevCode ? this.certRevCode : null),
            "hostOrganization":  this.hostOrganizationList.length == 1 ? this.hostOrganizationList[0].name : (this.selectedHostOrganization ? this.selectedHostOrganization.name : "")
        };
        let isAlreadyExist = false;
        //check for duplicate partNumber/MfgPartNumber/BU/Host organization combination
        for (var i = 0; i < this.smPartCertificationGridData.length; i++) {
            let existingRow = this.smPartCertificationGridData[i];
            if (newRow.partNumber == existingRow.partNumber && newRow.mfgPartNumber == existingRow.mfgPartNumber && newRow.businessUnit == existingRow.businessUnit && newRow.hostOrganization == existingRow.hostOrganization) {
                this.warningMessage = this.vari[0].DUPLICATE_PART_CERTIFICATION;
                isAlreadyExist = true;
                angular.element('#warningMess').modal('show');
            }
        }
        if (!isAlreadyExist) {
            this.smPartCertificationGridData.push(newRow);
        }
    }

    clickDelete() {
        $log.info('clickDelete getSelectedRowKeys', this.gridInstance.getSelectedRowKeys());
        // let rowKeys = this.gridInstance.getSelectedRowKeys();

        // let self = this;
        // angular.forEach(rowKeys, (row, key) => {
        //     $log.info('clickDelete row', row);
        //     let rIndex = gridGetRowIndexByKey(self.smPartCertificationGridContainer, row);
        //     gridDeleteRow(self.smPartCertificationGridContainer, rIndex);
        // });
        let rowKeys = this.gridInstance.getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(rowKeys, (row, key) => {
                            $log.info('clickDelete row', row);
                            let index = self.smPartCertificationGridData.indexOf(row);
                            self.smPartCertificationGridData.splice(index, 1);
                        });
                    }
                    this.savePartCertification(true);
                });
        }
    }

    clickCancel() {
        this.$state.go(this.stateName, {}, { "reload": this.stateName });
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateCommentsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isSmPartCertiViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.commentText',
            "readOnly": 'vm.isSmPartCertiViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            // this.cancelClick();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SmListController;
