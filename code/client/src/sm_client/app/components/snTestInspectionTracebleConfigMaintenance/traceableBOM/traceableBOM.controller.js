// LINT_TAG FF3DFC0B672E4099BFFF02EFA6052C4B1B524361D08CB6D689020E281513F176
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
// import { S_IFREG } from 'constants';

class TraceableBOMController extends ComponentController {
    constructor ( name, traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(name, dataService, $state, $q, $scope);
        const self = this;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.findFormLoaded = {};
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMUpperHistoryGridContainer = this.enums.TRACEABLE_BOM_UPPER_HISTORY_GRID_CONTAINER;
        this.traceableBOMUpperHistoryGenericName = this.enums.TRACEABLE_BOM_UPPER_HISTORY_GRID_GENERIC_NAME;
        this.traceableBOMLowerHistoryGridContainer = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER;
        this.traceableBOMLowerHistoryGenericName = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.lowerAttachmentBarSettings = [];

        this.domain.copyUlsn = false;

        // this.domain.isScreenReadOnly = false;
        this.domain.isUpperQueryState = $state.is('app.traceablebom.traceablebomquery');
        this.domain.isUpperListState = $state.is('app.traceablebom.traceablebomupperlist');
        this.domain.isLowerRelState = $state.is('app.traceablebom.traceablebomlowerrel');

        this.domain.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");

        if (this.domain.snPwadmin == null) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableBOMService.getSnPwAdmin(params).then(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.snPwadmin = data.snPwadmin;
                }
            });
        }

        if (!this.$state.previousState.name.includes("app.traceablebom")) {
            this.domain.clear();
        }
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('SAVE_SN_TRACEABLE_BOM_RECORD', event => {
            event.stopPropagation();
            this.saveUpperLevelRecord();
        });
        $scope.$on('LOAD_TRACEABLE_CONFIG', event => {
            if (name == 'traceableBOM') {
                this.loadTraceableConfiguration();
            }
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOM tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.validateUnAuthorizedAccess("SNfrmSnBOM5", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.domain.isScreenReadOnly = (this.domain.accessType != 'E' || 
            (this.domain && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit));

        if (name == 'traceableBOM') {
            this.initAttachmentBars();
        }

        super.activate();
    }

    getAllAttachmentBarSettings() {
        let allAttachmentBarSettings = this.domain.upperAttachmentBarSettings.slice();
        allAttachmentBarSettings.splice(allAttachmentBarSettings.length, 0, ...this.domain.lowerAttachmentBarSettings);
        return allAttachmentBarSettings;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('TRACEABLE_BOM_RECORD_CHANGED');
        this.loadTraceableConfiguration();
    }

    firstRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.traceableBOMUpperGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    initAttachmentBars () {
        this.domain.ulCommentsAttachSettings = {
            "isViewOnly":          this.upperCommentsDisabled(),
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ulHistoryCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.llHistoryCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.domain.ulCommentsAttachSettings );
        this.setupAttachBars( this.ulHistoryCommentsAttachSettings );
        this.setupAttachBars( this.llHistoryCommentsAttachSettings );
        this.domain.upperAttachmentBarSettings = [ this.domain.ulCommentsAttachSettings ];
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    openPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.domain.currentSelectedRecord.ulPartNumber = row[0].partNumber;
            this.domain.currentSelectedRecord.ulPartRev = row[0].partRevision;
            this.domain.currentSelectedRecord.partDesc = row[0].partDesc;
        }
    }

    lookupPartNumber () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ulPartNumber) {
            let params = {
                "partNumber":   this.domain.currentSelectedRecord.ulPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster);
                }
            });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    partInfoFromItemMaster(rec) {
        this.domain.currentSelectedRecord.partDesc = rec.partDesc;
        this.domain.currentSelectedRecord.ulPartRev = rec.partRevision;
    }

    commentAttachmentSaveEvent ( attachmentGrp ) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    openWorkOrderFind() {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            openWorkOrderFindForm( this, null, null );
        }, 0);
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.domain.currentSelectedRecord.workOrder = rowData.workOrder;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRecord.businessUnit || this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    openCopyBOMModal() {
        let newUpperLevelRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecordOriginalData = angular.copy(newUpperLevelRecord);
        this.domain.recordCopiedFrom = angular.copy(newUpperLevelRecord);
        this.domain.copyUlsn = this.domain.currentSelectedRecord.ulsn;
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        newUpperLevelRecord.snBomUpperPk = 0;
        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.traceableBOMUpperGridResults.push(newUpperLevelRecord);
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
        this.domain.newRecord = true;
        this.dataChanged();
        angular.element('#copyBOMModal').modal('show');
        this.loadUlMemoText('#copyBomCommentsMemo');
    }

    copyBOMClickOk() {
        this.domain.memoTextEdited = true; //need to store the memo when copying the BOM
        this.saveUpperLevelRecord();
        angular.element('#copyBOMModal').modal('hide');
    }

    copyBOMClickCancel() {
        this.cancelChanges();
        angular.element('#copyBOMModal').modal('hide');
    }

    openModifyKeyDataModal() {
        this.domain.modKeyData = true;
        this.dataChanged();
        angular.element('#modifyKeyDataModal').modal('show');
    }

    modifyKeyDataClickOK() {
        if (this.domain.modKeyMemo) {
            this.domain.memoText = `${this.domain.memoText || ''}
            
            ************************

            ${this.domain.modKeyMemo}`;
            this.domain.memoTextEdited = true;
            this.domain.modKeyMemo = '';
        }
        this.saveUpperLevelRecord();
        angular.element('#modifyKeyDataModal').modal('hide');
    }

    modifyKeyDataClickCancel() {
        this.domain.modKeyMemo = '';
        this.cancelChanges();
        angular.element('#modifyKeyDataModal').modal('hide');
    }

    getUpperAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableBOMService.getTraceableBOMUpperHistoryColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMUpperHistoryGridContainer, self.traceableBOMUpperHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.traceableBOMUpperHistoryGridContainer,
                self.traceableBOMUpperHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentSelectedUpperHistoryRecord = e.selectedRowsData[0];
            if (this.currentSelectedUpperHistoryRecord) {
                this.ulHistorycommentsAttachSettings.attachmentGrp = this.currentSelectedUpperHistoryRecord.attachmentGrp;
                this.loadUlHistoryMemoText();
                this.loadLowerHistoryData();
            }
        };

        return gridConfig;
    }

    getLowerAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableBOMService.getTraceableBOMLowerHistoryColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMLowerHistoryGridContainer, self.traceableBOMLowerHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.traceableBOMLowerHistoryGridContainer,
                self.traceableBOMLowerHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentSelectedLowerHistoryRecord = e.selectedRowsData[0];
            this.llHistorycommentsAttachSettings.attachmentGrp = this.currentSelectedLowerHistoryRecord.attachmentGrp;
            this.loadLlHistoryMemoText('#llHistoryCommentsMemo');
        };

        return gridConfig;
    }

    openAuditTrailModal() {
        this.upperHistoryGridConfig = this.getUpperAuditTrailGridConfig();
        this.lowerHistoryGridConfig = this.getLowerAuditTrailGridConfig();
        const params = {
            "ulsn":         this.domain.currentSelectedRecord.ulsn,
            "rev":          this.domain.currentSelectedRecord.ulRev,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.traceableBOMUpperHistoryData = [];
        this.traceableBOMLowerHistoryData = [];

        this.traceableBOMService.getTraceableBOMAuditList(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.snBOMUpperList) {
                    this.traceableBOMUpperHistoryData = data.snBOMUpperList;
                    this.currentSelectedUpperHistoryRecord = data.snBOMUpperList[0];
                    this.loadUlHistoryMemoText();
                    this.loadLowerHistoryData();
                }
            }
        });
        angular.element("#traceableBOMAuditTrail").modal('show');
    }

    loadLowerHistoryData() {
        if (!this.currentSelectedUpperHistoryRecord) {
            this.traceableBOMLowerHistoryData = [];
        } else {
            const params = {
                "ulsn":         this.currentSelectedUpperHistoryRecord.ulsn,
                "rev":          this.currentSelectedUpperHistoryRecord.ulRev,
                "businessUnit": this.currentSelectedUpperHistoryRecord.businessUnit
            };

            return this.traceableBOMService.getTraceableBOM(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.lowerLevels) {
                        this.traceableBOMLowerHistoryData = data.lowerLevels;

                        if (data.lowerLevels.length) {
                            this.currentSelectedLowerHistoryRecord = data.lowerLevels[0];
                        }
                    }
                }
            });
        }
    }

    createNew() {
        $('#ulCommentsMemo').attr('contenteditable', true);
        $('#ulCommentsMemo').html('');
        this.domain.memoText = '';
        this.domain.memoTextEdited = false;
        const newUpperLevelRecord = {
            "snBomUpperPk":        0,
            "ulPartRev":           null,
            "lineReplaceableUnit": 'F',
            "customerReportable":  'F',
            "attachmentGrp":       0,
            "businessUnit":        this.userData.businessUnit
        };

        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.traceableBOMUpperGridResults.push(newUpperLevelRecord);
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
        this.domain.traceableBOMLowerRelOriginalGridData = angular.copy(this.domain.traceableBOMLowerRelGridData);
        this.domain.traceableBOMLowerRelGridData = [];
        this.domain.traceableBOMLowerGridResults = [];
        this.domain.newRecord = true;
        this.dataChanged();
    }

    saveUpperLevelRecord() {
        saveAttachmentBars(this.getAllAttachmentBarSettings()).then(() => {
            if (this.domain.currentSelectedRecord.ulPartNumber) {
                if (this.domain.traceableBOMLowerRelGridData) {
                    this.domain.traceableBOMLowerRelGridData.forEach(bmlower => {
                        bmlower.traceByInventoryItemNumber = bmlower.traceByInventoryItemNumber == true ? 'T' : 'F';
                    });
                }

                let updateMRU = this.domain.newRecord || this.domain.modKeyData || this.domain.copyUlsn;
                if (this.domain.currentSelectedRecord.workOrder && updateMRU) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.workOrder);
                }
                if (this.domain.currentSelectedRecord.ulPartNumber && updateMRU) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.ulPartNumber);
                }

                let params = {
                    "upper":            this.domain.currentSelectedRecord,
                    "isNew":            this.domain.newRecord,
                    "modKeyData":       this.domain.modKeyData,
                    "lowerList":        this.domain.traceableBOMLowerRelGridData || [],
                    "ulMemoText":       this.domain.memoText,
                    "ulMemoTextEdited": this.domain.memoTextEdited,
                    "businessUnit":     this.userData.businessUnit,
                    "copyUlsn":         this.domain.copyUlsn || null,
                    "orignalRecord":    this.domain.recordCopiedFrom || null
                };

                if (this.domain.itemConfigRequired) {
                    params.itemConfigRequired = this.domain.itemConfigRequired;
                }

                return this.traceableBOMService.updateTraceableBOM(params).then(data => {
                    if (data.message) {
                        if (data.message === 'UPDATE_ITEM_MASTER_CONFIG_REQUIRED') {
                            const message = this.vari[0][data.message].replace('%1%', this.domain.currentSelectedRecord.ulPartNumber);
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.domain.itemConfigRequired = 'T';
                                        return this.saveUpperLevelRecord();
                                    } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                        this.domain.itemConfigRequired = 'F';
                                        return this.saveUpperLevelRecord();
                                    }
                                });
                        } else {
                            const message = this.vari[0][data.message] || data.message;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.upperLevel;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                        if (this.domain.newRecord) {
                            let index = this.domain.traceableBOMUpperListGridData.findIndex(item => item.snBomUpperPk == 0);
                            this.domain.traceableBOMUpperListGridData.splice(index, 1, this.domain.currentSelectedRecord);
                        } else {
                            let index = this.domain.traceableBOMUpperListGridData.findIndex(item => {
                                return item.ulsn == this.domain.currentSelectedRecord.ulsn && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
                            });
                            if (index != -1) {
                                this.domain.traceableBOMUpperListGridData.splice(index, 1, this.domain.currentSelectedRecord);
                            } else {
                                this.domain.traceableBOMUpperListGridData.push(this.domain.currentSelectedRecord);
                            }
                        }
                        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.findIndex(item => {
                            return item.ulsn == this.domain.currentSelectedRecord.ulsn && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
                        });
                        if (this.domain.currentRecordIndex != -1) {
                            this.domain.traceableBOMUpperGridResults.splice(this.domain.currentRecordIndex, 1, this.domain.currentSelectedRecord);
                        } else {
                            this.domain.traceableBOMUpperGridResults.push(this.domain.currentSelectedRecord);
                            this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
                        }
                        this.domain.traceableBOMUpperListOriginalGridData = this.domain.traceableBOMUpperListGridData.slice();
                        if (data.lowerLevels) {
                            this.domain.traceableBOMLowerRelGridData = data.lowerLevels;
                            this.domain.traceableBOMLowerRelOriginalGridData = angular.copy(this.domain.traceableBOMLowerRelGridData);
                            this.domain.currentSelectedLowerRecord = null;
                        }
                        this.domain.clearFlags();
                        this.domain.lowerRelDataEdited = false;
                        this.loadBomUpperMapSource();
                        this.Scope.$broadcast('TRACEABLE_BOM_RECORD_CHANGED');
                        this.Scope.$broadcast('TRACEABLE_BOM_LOWER_CHANGED');
                    }
                });
            } else {
                const message = this.vari[0]['INVALID_PART_NUMBER'];
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return this.$q.resolve([]);
            }
        });
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACEABLE_BOM);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toggleUpperLevelRecordStatus('A');
                }
            });
    }

    toggleUpperLevelRecordStatus(status) {
        this.domain.currentSelectedRecord.rstatus = status;
        let params = {
            "upper":            this.domain.currentSelectedRecord,
            "isNew":            this.domain.newRecord,
            "modKeyData":       this.domain.modKeyData,
            "lowerList":        this.domain.unfilteredLowerRecords || this.domain.traceableBOMLowerGridData || [],
            "ulMemoText":       this.domain.memoText,
            "ulMemoTextEdited": this.domain.memoTextEdited,
            "businessUnit":     this.userData.businessUnit,
            "copyUlsn":         this.domain.copyUlsn || null,
            "rStatusToggle":    true
        };

        return this.traceableBOMService.updateTraceableBOM(params).then(data => {
            if (data.message) {
                const message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.traceableBOMUpperListGridData.indexOf(this.domain.currentSelectedRecord);
                this.domain.traceableBOMUpperListGridData.splice(index, 1);
                index = this.domain.traceableBOMUpperGridResults.indexOf(this.domain.currentSelectedRecord);
                this.domain.traceableBOMUpperGridResults.splice(index, 1);
                if (this.domain.traceableBOMUpperGridResults.length) {
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperGridResults[0];
                    this.domain.currentRecordIndex = 0;
                    this.Scope.$broadcast('DELETE_DATA');
                }
                this.domain.clearFlags();
            }
        });
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toggleUpperLevelRecordStatus('I');
                }
            });
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        cancelAttachmentBars(this.getAllAttachmentBarSettings()).then(() => {
            this.domain.clearFlags();
            this.domain.traceableBOMUpperListGridData = this.domain.traceableBOMUpperListOriginalGridData.slice();
            this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
            this.domain.currentRecordIndex = this.domain.currentSelectedRecord ? this.domain.traceableBOMUpperGridResults.findIndex(row => row.ulsn == this.domain.currentSelectedRecord.ulsn) : 0;
            this.loadTraceableConfiguration();
            this.Scope.$broadcast('TRACEABLE_BOM_RECORD_CHANGED');
        });
    }

    updateMemoText() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    loadUlMemoText (element) {
        $(element).attr('contenteditable', !this.domain.isScreenReadOnly &&  this.domain.currentSelectedRecord ? true : false); //this.domain.newRecord

        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.ulBomMtsn : 0,
            "businessUnit": this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord : this.userData.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.traceableBOMService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.domain.memoText = '';
            this.domain.memoTextEdited = false;
            deferred.resolve();
        }

        return deferred.promise;
    }

    loadUlHistoryMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.currentSelectedUpperHistoryRecord.ulBomMtsn,
            "businessUnit": this.currentSelectedUpperHistoryRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.traceableBOMService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.ulHistoryMemoText = data.memoHtml;
                    } else {
                        this.ulHistoryMemoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.ulHistoryMemoText = '';
            deferred.resolve();
        }

        return deferred.promise;
    }

    loadLlHistoryMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.currentSelectedLowerHistoryRecord.llCustMtsn,
            "businessUnit": this.currentSelectedLowerHistoryRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.traceableBOMService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.llHistoryMemoText = data.memoHtml;
                    } else {
                        this.llHistoryMemoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            deferred.resolve();
        }

        return deferred.promise;
    }

    loadTraceableConfiguration () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ulsn ) {
            const params = {
                "ulsn":         this.domain.currentSelectedRecord.ulsn,
                "rev":          this.domain.currentSelectedRecord.ulRev,
                "bomConfigId":  this.domain.currentSelectedRecord.bomConfigId,
                "bomRevision":  this.domain.currentSelectedRecord.bomRevision,
                "ulPartNumber": this.domain.currentSelectedRecord.ulPartNumber,
                "ulPartRev":    this.domain.currentSelectedRecord.ulPartRev,
                "workOrder":    this.domain.currentSelectedRecord.workOrder,
                "rStatus":      this.domain.currentSelectedRecord.rstatus,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            return this.traceableBOMService.getTraceableConfiguration(params).then(data => {
                if (data.message) {
                    const message = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentTraceableBOMConfig = data;
                    Object.assign(this.domain.currentSelectedRecord, data.upperLevel);
                    if (!this.domain.traceableBOMLowerRelGridData) {
                        this.domain.traceableBOMLowerRelGridData = data.lowerLevels;
                    } else {
                        this.domain.traceableBOMLowerRelGridData.splice(0, this.domain.traceableBOMLowerRelGridData.length, ...data.lowerLevels);
                    }
                    this.domain.traceableBOMLowerRelOriginalGridData = angular.copy(data.lowerLevels);
                    this.domain.memoText = '';
                    this.domain.modKeyMemo = '';
                    this.domain.lowerRelDataEdited = false;
                    this.loadUlMemoText('#ulCommentsMemo');
                    this.domain.ulCommentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
                    this.domain.ulCommentsAttachSettings.isViewOnly = this.upperCommentsDisabled();
                    this.Scope.$broadcast('TRACEABLE_BOM_LOWER_CHANGED');
                }
            });
        }
        // else{
        //     this.domain.currentTraceableBOMConfig = [];
        //     this.domain.traceableBOMUpperListGridData = [];
        //     this.domain.traceableBOMUpperListOriginalGridData = angular.copy([]);
        //     this.domain.traceableBOMLowerRelGridData = [];
        //     this.domain.traceableBOMLowerRelOriginalGridData = angular.copy(this.domain.traceableBOMLowerRelGridData);
        //     this.domain.currentSelectedRecord = null;
        //     this.domain.currentSelectedLowerRecord = null;
        //     this.domain.memoText =  "";
        // }
    }

    getEditorConfigUlCommentsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateMemoText();
                }
            });
        };
        editorConfig.readOnly = 'vm.upperCommentsDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.memoText',
            "readOnly": 'vm.upperCommentsDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfiCopyBomCommentsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'vm.upperCommentsDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.memoText',
            "readOnly": 'vm.upperCommentsDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfiModifyKeyCommentsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.modKeyMemo',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigUlHistoryCommentsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.ulHistoryMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigLlHistoryCommentsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.llHistoryMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadBomUpperMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.traceableBOMUpperListGridData.slice(),
            "paginate": false
        });
    }

    upperCommentsDisabled() {
        return this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord) || !this.domain.currentSelectedRecord.ulsn || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }
}

export default TraceableBOMController;
