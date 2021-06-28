// LINT_TAG 5EDB9DEC9B5C35E418ADB35D4BAB5E61C1F82EF28712297EFC1F518FB54A1EB
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openExportClassificationFindForm } from '../../../common/exportClassificationFindForm/exportClassificationFindForm.controller';

class ExportLicenseFormViewController extends ExportLicenseController {
    constructor(exportLicenseFormViewService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, messageDialogBoxService) {
        super('exportLicenseFormView', dataService, exportlicensedomain, exportLicenseFormViewService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        // this.redirectToState = $stateParams.redirectToState;
        // $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseFormViewService = exportLicenseFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.isDataModified = false;
        this.auditExportLicenseGridContainer = "auditExportLicenseGridContainer";
        this.auditLoginIdRelationListGridContainer = "auditLoginIdRelationListGridContainer";
        this.auditCountryCodeRelationListGridContainer = "auditCountryCodeRelationListGridContainer";
        this.auditUpperPartNumRelListGridContainer = "auditUpperPartNumRelListGridContainer";
        this.auditLowerPartNumRelListGridContainer = "auditLowerPartNumRelListGridContainer";
        this.auditExportLicenseGridGenericeName = this.enums.AUDIT_EXPORT_LICENSE_GRID_GENERIC_NAME;
        this.auditLoginIdRelationGridGridGenericeName = this.enums.AUDIT_LOGIN_ID_REL_GRID_GENERIC_NAME;
        this.auditCountryCodeRelationGridGenericeName = this.enums.AUDIT_COUNTRY_CODE_REL_GRID_GENERIC_NAME;
        this.auditUpperLevelPartNumberGridGridGenericeName = this.enums.AUDIT_UPPER_LEVEL_PART_GRID_GENERIC_NAME;
        this.auditLowerLevelPartNumberGridGenericName = this.enums.AUDIT_LOWER_LEVEL_PART_GRID_GENERIC_NAME;
        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        // if (this.domain.currentSelectedRecord) {
        //     this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
        //     this.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        // } else {
        //     this.attachmentGrp = 0;
        // }

        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.domain.recordEdited = false;
            self.initializeData();
        });

        $scope.$on('RELOAD_DATA', function (event, arg) {
            self.domain.recordEdited = false;
            self.initializeData();
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.domain.currentSelectedRecord = angular.copy(self.domain.copycurrentSelectedRecord);
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.initializeData();
        });

        $scope.$on('UPDATE_DATE_FIELDS_IN_REQUEST', function (event, arg) {
            self.updateDatesInRequestObject();
        });

        // $scope.$on('CREATE_EXPORT_LICENSE_DATA', function (event, arg) {

        //     self.domain.currentSelectedRecord.businessUnit = self.userData.businessUnit;
        //     self.initAttachmentBars();
        //     self.setMenuAccess();
        //     self.getMemoText();
        //     // self.getMemoText();
        // });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.initializeData();
    }

    initializeData() {
        this.isDataLoading = true;
        this.isDataModified = false;
        this.initAttachmentBars();
        this.getMemoText();
        this.setMenuAccess();
        setTimeout(() => {
            this.isDataLoading = false;
        }, 600);
    }

    initAttachmentBars () {
        this.exportLicenseFormViewAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.auditExportLicenseAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.exportLicenseFormViewAttachSettings );
        this.setupAttachBars( this.auditExportLicenseAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.exportLicenseFormViewAttachSettings,
            this.auditExportLicenseAttachSettings
        ];

        this.exportLicenseFormViewAttachSettings.businessUnit = ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit) ? this.domain.currentSelectedRecord.businessUnit : this.exportLicenseFormViewAttachSettings.businessUnit;
        this.auditExportLicenseAttachSettings.businessUnit = (this.domain.currentSelectedRecord &&  this.domain.currentSelectedRecord.businessUnit ) ? this.domain.currentSelectedRecord.businessUnit : this.auditExportLicenseAttachSettings.businessUnit;
        this.exportLicenseFormViewAttachSettings.attachmentGrp = ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.attachmentGrp) ? this.domain.currentSelectedRecord.attachmentGrp : 0;
    }

    setMenuAccess() {
        this.isScreenReadOnly = false;
        if (!this.domain.currentSelectedRecord || this.domain.accessType != "E" ||
        (this.domain.currentSelectedRecord.acExportLicensePk > 0 && this.domain.currentSelectedRecord.rstatus != "A") ||
        this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
        !(this.userData.menuAccessMap.ACtsExportLicense746 && this.userData.menuAccessMap.ACtsExportLicense746.accessType == "E")) {
            this.isScreenReadOnly = true;
        }
        this.exportLicenseFormViewAttachSettings.isViewOnly = this.isScreenReadOnly;
    }

    getMemoText() {
        if (this.domain.currentSelectedRecord) {
            this.dateModified = this.dateToFrmtDate(this.domain.currentSelectedRecord.dateModified);
            this.exportDatePrepared = this.frmtDateToDate(this.domain.currentSelectedRecord.exportDatePrepared);
            this.exportDateValid =  this.frmtDateToDate(this.domain.currentSelectedRecord.exportDateValid);
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.exportCommentMtsn > 0) {
                let parm = {};
                parm.moduleType = 'AC';
                parm.businessUnit = this.domain.currentSelectedRecord.businessUnit;
                parm.rStatus = 'A';
                parm.mtsn = this.domain.currentSelectedRecord.exportCommentMtsn;
                this.dataService.getStandardRemarkMemo(parm).then(data => {
                    if (data.data.message) {
                        this.domain.currentSelectedRecord.memoText = "";
                    } else {
                        this.domain.currentSelectedRecord.memoText = data.data.text;
                    }
                });
            } else {
                this.domain.currentSelectedRecord.memoText = "";
            }
        }
    }

    getAuditMemoText() {
        if (this.domain.currentSelectedRecord && this.currentSelecteAuditExportLicenseRecord && this.currentSelecteAuditExportLicenseRecord.exportCommentMtsn > 0) {
            let parm = {};
            parm.moduleType = 'AC';
            parm.businessUnit = this.currentSelecteAuditExportLicenseRecord.businessUnit;
            parm.rStatus = 'A';
            parm.mtsn = this.currentSelecteAuditExportLicenseRecord.exportCommentMtsn;
            this.dataService.getStandardRemarkMemo(parm).then(data => {
                if (data.data.message) {
                    this.currentSelecteAuditMemoText = "";
                } else {
                    this.currentSelecteAuditMemoText = data.data.text;
                }
            });
        } else {
            this.currentSelecteAuditMemoText = "";
        }
    }

    updateExportLicesnseAttachentGrp(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    commentModified() {
        this.domain.currentSelectedRecord.isCommentUpdating = true;
        this.dataModified();
    }

    dataModified() {
        if (!this.isDataLoading) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.isDataModified = true;
        }
    }

    auditTrail() {
        if (!this.auditSubTabGridContainer) {
            this.auditSubTabGridContainer = this.auditExportLicenseGridContainer;
        }
        this.auditExportLicenseGridData = [];
        this.auditExportLicenseGridConfig = this.getAuditExportLicenseGridConfig();
        this.auditLoginIdRelationListGridData = [];
        this.auditLoginIdRelationListGridConfig = this.getAuditLoginIdRelationListGridConfigs();
        this.auditCountryCodeRelationList = [];
        this.auditCountryCodeRelationListGridConfig = this.getAuditCountryCodeRelationListGridConfigs();
        this.auditUpperPartNumRelList = [];
        this.auditUpperPartNumRelListGridConfig = this.getAuditUpperPartNumRelListGridConfigs();
        this.auditLowerPartNumRelList = [];
        this.auditLowerPartNumRelListGridConfig = this.getAuditLowerPartNumRelListGridConfigs();

        let params = {
            "elsn":         this.domain.currentSelectedRecord.elsn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.getExportLicenseAuditTrailData(params)
            .then(data => {
                $log.info('getExportLicenseAuditTrailData ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningModalFromView").modal("show");
                } else {
                    if (data.data.exportLicenseHistoryList) {
                        this.auditExportLicenseGridData = data.data.exportLicenseHistoryList;
                    } else {
                        this.auditExportLicenseGridData = [];
                    }
                    this.auditExportLicenseGridConfig = this.getAuditExportLicenseGridConfig();
                    angular.element("#auditTrailExportLicense").modal("show");
                }
            });
    }

    getAuditExportLicenseGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getExportLicenseAuditGridColumns(this.vari[0]);
        gridConfig.height = 300;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };

        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            self.initDragging();
            var keys = e.component.getSelectedRowKeys();
            if (self.auditExportLicenseGridData.length > 0) {
                if (keys.length == 0 && self.currentSelecteAuditExportLicenseRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.currentAuditExportLicenseRecordIndex = 0;
                    self.currentSelecteAuditExportLicenseRecord = (self.auditExportLicenseGridData && self.auditExportLicenseGridData.length > 0) ? self.auditExportLicenseGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.auditExportLicenseGridData.indexOf(self.currentSelecteAuditExportLicenseRecord));
                    self.currentAuditExportLicenseRecordIndex = self.auditExportLicenseGridData.indexOf(self.currentSelecteAuditExportLicenseRecord);
                    self.currentSelecteAuditExportLicenseRecord = self.auditExportLicenseGridData[self.auditExportLicenseGridData.indexOf(self.currentSelecteAuditExportLicenseRecord)];
                }
                self.loadExpoLicenseData();
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            self.currentAuditExportLicenseRecordIndex = self.auditExportLicenseGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelecteAuditExportLicenseRecord = self.auditExportLicenseGridData[self.auditExportLicenseGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (e.data) {
                    self.currentSelecteAuditExportLicenseRecord = e.data;
                    self.loadExpoLicenseData();
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.auditExportLicenseGridContainer, self.auditExportLicenseGridGenericeName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditExportLicenseGridContainer, self.auditExportLicenseGridGenericeName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    getExportLicenseAuditGridColumns(lang) {
        let columns = [

            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang.EXPORT_LICENSE
            },
            {
                "alignment": 'center',
                "dataField": 'exportLicenseDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'exportAgency',
                "caption":   lang.ISSUING_AGENCY
            },
            {
                "alignment": 'center',
                "dataField": 'exportDestCountry',
                "caption":   lang.DESTINATION_COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'exportDatePrepared',
                "caption":   lang.DATE_PREPARED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang.LICENSE_VALID_UNTIL
            },
            {
                "alignment": 'center',
                "dataField": 'exportType',
                "caption":   lang.LICENSE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'pmddtcCode',
                "caption":   lang.PM_DDTC_APPLICANT_REGISTRANT_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "calculateCellValue": data => this.dataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'isLicenseDeleted',
                "caption":   lang.IS_LICENSE_DELETED
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang.EXPORT_CLASSIFICATION_US
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang.EXPORT_CLASSIFICATION_UK
            }
        ];
        return columns;
    }

    loadExpoLicenseData() {
        $log.info('loadExpoLicenseData');
        this.auditExportLicenseAttachSettings.attachmentGrp = this.currentSelecteAuditExportLicenseRecord.attachmentGrp;
        this.getAuditMemoText();
        let params = {
            "elsn":         this.currentSelecteAuditExportLicenseRecord.elsn,
            "businessUnit": this.currentSelecteAuditExportLicenseRecord.businessUnit,
            "revision":     this.currentSelecteAuditExportLicenseRecord.revision
        };
        this.dataService.getExportLicenseData(params)
            .then(data => {
                $log.info('getExportLicenseData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningModalFromView').modal('show');
                } else {
                    this.auditExportLicenseRelations = data.data.exportLicenseRelations;

                    this.auditLoginIdRelationListGridData = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getLoginRecordsFromDomain) : [];
                    this.auditCountryCodeRelationList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
                    this.auditUpperPartNumRelList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getUpperPartRecordsFromDomain) : [];
                    this.auditLowerPartNumRelList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getLowerPartRecordsFromDomain) : [];
                }
            });
    }

    //Audit Trail Login Id Relation
    getAuditLoginIdRelationListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAuditLoginIdRelationListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            self.initDragging();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.auditLoginIdRelationListGridContainer, self.auditLoginIdRelationGridGridGenericeName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditLoginIdRelationListGridContainer, self.auditLoginIdRelationGridGridGenericeName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    getAuditLoginIdRelationListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "dataField":          'permission',
                "dataType":           'boolean',
                "caption":            lang.PERMISSION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.permission == 'T' || data.permission == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? true : false);
                    this.defaultSetCellValue(rowData, newValue);
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "dataType":           'date',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "calculateCellValue": data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            }
        ];

        return columns;
    }

    //Audit Trail Upper Part Num Rel
    getAuditUpperPartNumRelListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAuditUpperPartNumRelListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            self.initDragging();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.auditUpperPartNumRelListGridContainer, self.auditUpperLevelPartNumberGridGridGenericeName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditUpperPartNumRelListGridContainer, self.auditUpperLevelPartNumberGridGridGenericeName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };
        return gridConfig;
    }

    getAuditUpperPartNumRelListColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.UPPER_PART_NUM,
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partType',
                "allowEditing": false,
                "caption":      lang.PART_TYPE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang.DATE_REVISED,
                "dataType":           'date',
                "cssClass":           'readonly',
                "calculateCellValue": data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    //Audit Trail Upper Part Num Rel
    getAuditLowerPartNumRelListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAuditLowerPartNumRelListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        let self = this;

        gridConfig.stateStoring = initGridStateStoring(self, self.auditLowerPartNumRelListGridContainer, self.auditLowerLevelPartNumberGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditLowerPartNumRelListGridContainer, self.auditLowerLevelPartNumberGridGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    getAuditLowerPartNumRelListColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.LOWER_PART_NUM
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang.DATE_REVISED,
                "dataType":           'date',
                "cssClass":           'readonly',
                "calculateCellValue": data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    //Audit Trail Country Code Relation
    getAuditCountryCodeRelationListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCountryCodeExportRelListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            self.initDragging();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.auditCountryCodeRelationListGridContainer, self.auditCountryCodeRelationGridGenericeName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditCountryCodeRelationListGridContainer, self.auditCountryCodeRelationGridGenericeName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    getCountryCodeExportRelListColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'countryCode',
                "allowEditing": false,
                "caption":      lang.COUNTRY_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'countryName',
                "allowEditing": false,
                "caption":      lang.COUNTRY_NAME,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang.DATE_REVISED,
                "dataType":           'date',
                "cssClass":           'readonly',
                "calculateCellValue": data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    prevRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1 && this.currentAuditExportLicenseRecordIndex > 0) {
            this.currentAuditExportLicenseRecordIndex--;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    nextRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1 && this.currentAuditExportLicenseRecordIndex < this.auditExportLicenseGridData.length - 1) {
            this.currentAuditExportLicenseRecordIndex++;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    firstRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1) {
            this.currentAuditExportLicenseRecordIndex = 0;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    lastRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1) {
            this.currentAuditExportLicenseRecordIndex = this.auditExportLicenseGridData.length - 1;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    allowPrev() {
        return (this.auditExportLicenseGridData && this.currentAuditExportLicenseRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.auditExportLicenseGridData && this.currentAuditExportLicenseRecordIndex < (this.auditExportLicenseGridData.length - 1)) ? true : false;
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.auditExportLicenseGridContainer);
        dataGrid.selectRows(this.currentSelecteAuditExportLicenseRecord, false);
        //this.scrollToSelectedListRow(dataGrid, this.auditExportLicenseGridData.indexOf(this.currentSelecteAuditExportLicenseRecord));
    }

    updateDatesInRequestObject() {
        this.domain.currentSelectedRecord.exportDatePrepared = this.dateToFrmtDate(this.exportDatePrepared);
        this.domain.currentSelectedRecord.exportDateValid =  this.dateToFrmtDate(this.exportDateValid);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    openExportClassificationUsFind() {
        this.findFormLoaded.exportClassification = true;
        this.findClassificationUs = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#exportClassificationQuery').modal('show');
            openExportClassificationFindForm(this);
        }, 0);
    }

    openExportClassificationUkFind() {
        this.findFormLoaded.exportClassification = true;
        this.findClassificationUk = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#exportClassificationQuery').modal('show');
            openExportClassificationFindForm(this);
        }, 0);
    }

    exportClassificationFindFormGridClickOK ( selectedRow ) {
        angular.element( '#exportClassificationQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].exportClassification) {
            if (this.findClassificationUs) {
                this.domain.currentSelectedRecord.exportClassificationUs = selectedRow[0].exportClassification;
                this.findClassificationUs = false;
            } else if (this.findClassificationUk) {
                this.domain.currentSelectedRecord.exportClassificationUk = selectedRow[0].exportClassification;
                this.findClassificationUk = false;
            }
            this.dataChanged();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (!super.getGoingToState().includes("exportlicenseformview") && this.isDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningModalFromView' ).modal( 'show' );
                }

                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    initDragging () {
        let self = this;
        $( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  function ( event, ui ) {
                var $originalRow = $( this ),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );

        $( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ).droppable( {
            "hoverClass": 'column-chooser-drop-hover',
            "drop":       function ( event, ui ) {
                let gridInstance = getGridInstance(self.auditSubTabGridContainer);
                let start = new Date().getTime();
                gridInstance.beginUpdate();
                let columnChooserView = gridInstance.getView( "columnChooserView" );
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = self.getColumnIndex( visibleColumns, ui.draggable.data( "itemId" ) );
                let targetRowKey = self.getColumnIndex( visibleColumns, $( event.target ).data( "itemId" ) );

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = gridInstance.columnOption( ui.draggable.data( "itemId" ) );
                let targetColumn = gridInstance.columnOption( $( event.target ).data( "itemId" ) );

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = ( targetColumn.visibleIndex < dragginColumn.visibleIndex ) ? 1 : -1;
                var moveTo = angular.copy( visibleColumns[targetColumn.visibleIndex] );
                for ( var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++ ) {
                    if ( ( visibleColumns[dataIndex].visibleIndex > Math.min( targetColumn.visibleIndex, dragginColumn.visibleIndex ) ) && ( visibleColumns[dataIndex].visibleIndex < Math.max( targetColumn.visibleIndex, dragginColumn.visibleIndex ) ) ) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                        // gridInstance.columnOption(visibleColumns[dataIndex].dataField, "visibleIndex", updatedIndex);
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                // gridInstance.columnOption(visibleColumns[targetIndex].dataField, "visibleIndex",  visibleColumns[targetIndex].visibleIndex + draggingDirection);
                // gridInstance.columnOption(visibleColumns[draggingIndex].dataField, "visibleIndex",  moveTo.visibleIndex);
                let allOptions = gridInstance.option();
                allOptions.customizeColumns( visibleColumns, true );
                columnChooserView._updateList( true );
                gridInstance.option("columns", visibleColumns);
                let end = new Date().getTime();
                let time = end - start;
                console.log("D&D Time9: -" + time);
                gridInstance.endUpdate();
                end = new Date().getTime();
                time = end - start;
                console.log("D&D Time10: -" + time);
                gridInstance.refresh();
                end = new Date().getTime();
                time = end - start;
                console.log("D&D Time11: -" + time);

                // gridInstance.repaint();
            }
        } );
    }

    getColumnIndex ( columns, dataIndex ) {
        for ( let i = 0; i < columns.length; i++ ) {
            if ( columns[i].index == dataIndex ) {
                return i;
            }
        }
    }

    auditSubTabChanged(subTab) {
        switch (subTab) {
            case "exportLicense":
                this.auditSubTabGridContainer = this.auditExportLicenseGridContainer;
                break;
            case "partNumRel":
                this.auditSubTabGridContainer = this.auditUpperPartNumRelListGridContainer;
                break;
            case "loginIdRel":
                this.auditSubTabGridContainer = this.auditLoginIdRelationListGridContainer;
                break;
            case "countryCodeRel":
                this.auditSubTabGridContainer = this.auditCountryCodeRelationListGridContainer;
                break;
        }
    }
}

export default ExportLicenseFormViewController;
