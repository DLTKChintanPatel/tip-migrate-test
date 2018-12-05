// LINT_TAG 7AC1F85FC0E7881995472820A961A1C9E043F540695754BB0D0E1FBB66B9E1DA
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

class TraceableBOMController extends ComponentController {
	constructor ( name, traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(name, dataService, $state, $q, $scope);
        const self = this;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.Scope = $scope;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMUpperHistoryGridContainer = this.enums.TRACEABLE_BOM_UPPER_HISTORY_GRID_CONTAINER;
        this.traceableBOMUpperHistoryGenericName = this.enums.TRACEABLE_BOM_UPPER_HISTORY_GRID_GENERIC_NAME;
        this.traceableBOMLowerHistoryGridContainer = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER;
        this.traceableBOMLowerHistoryGenericName = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";
        this.domain.isUpperListState = $state.is('app.traceablebom.traceablebomupperlist');

        this.domain.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('SAVE_SN_TRACEABLE_BOM_RECORD', this.saveUpperLevelRecord.bind(this));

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
        this.initAttachmentBars();
    }

    setRecord(record){
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('TRACEABLE_BOM_RECORD_CHANGED');
    }

    firstRecord() {
        if (this.domain.traceableBOMUpperListGridData && this.domain.traceableBOMUpperListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.traceableBOMUpperListGridData[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.traceableBOMUpperListGridData && this.domain.traceableBOMUpperListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.traceableBOMUpperListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.traceableBOMUpperListGridData && this.domain.traceableBOMUpperListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.traceableBOMUpperListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.traceableBOMUpperListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.traceableBOMUpperListGridData && this.domain.traceableBOMUpperListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.traceableBOMUpperListGridData.length - 1;
            this.setRecord(this.domain.traceableBOMUpperListGridData[this.domain.currentRecordIndex]);
        }
    }

	initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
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
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(row && row[0].partNumber){
            this.domain.currentSelectedRecord.ulPartNumber = row[0].partNumber;
            this.domain.currentSelectedRecord.ulPartRev = row[0].partRev;
        }
    }


    openWorkOrderFind() {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this, null, null );
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.domain.currentSelectedRecord.workOrder = rowData.workOrder;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit || this.userData.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
    }

    openCopyBOMModal() {
        const newUpperLevelRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.copyUlsn = this.domain.currentSelectedRecord.ulsn;
        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperListGridData.length - 1;
        this.domain.newRecord = true;
        this.dataChanged();
        angular.element('#copyBOMModal').modal('show');
    }

    copyBOMClickOk() {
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
        this.saveUpperLevelRecord();
        angular.element('#modifyKeyDataModal').modal('hide');
    }

    modifyKeyDataClickCancel() {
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
            getToolBarConfig(
                e,
                self,
                self.traceableBOMUpperHistoryGridContainer,
                self.traceableBOMUpperHistoryGenericName,
                self.gridConfigList,
                self.vari[0]
            );
        }
        
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentSelectedUpperHistoryRecord = e.selectedRowsData[0];
            this.loadLowerHistoryData();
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
            getToolBarConfig(
                e,
                self,
                self.traceableBOMLowerHistoryGridContainer,
                self.traceableBOMLowerHistoryGenericName,
                self.gridConfigList,
                self.vari[0]
            );
        }

        return gridConfig;
    }

    openAuditTrailModal() {
        this.upperHistoryGridConfig = this.getUpperAuditTrailGridConfig();
        this.lowerHistoryGridConfig = this.getLowerAuditTrailGridConfig();
        const params = {
            ulsn: this.domain.currentSelectedRecord.ulsn,
            rev: this.domain.currentSelectedRecord.ulRev,
            businessUnit: this.userData.businessUnit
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
                ulsn: this.currentSelectedUpperHistoryRecord.ulsn,
                rev: this.currentSelectedUpperHistoryRecord.ulRev,
                businessUnit: this.userData.businessUnit
            };

            return this.traceableBOMService.getTraceableBOM(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.lowerLevels) {
                        this.traceableBOMLowerHistoryData = data.lowerLevels;
                    }
                }
            })
        }
    }

    createNew() {
        const newUpperLevelRecord = {
            snBomUpperPk: 0,
            ulPartRev: 1,
            lineReplaceableUnit: 'F',
            customerReportable: 'F',
            attachmentGrp: 0
        };

        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperListGridData.length - 1;
        this.domain.newRecord = true;
        this.dataChanged();
    }

    saveUpperLevelRecord() {
        let params = {
            upper: this.domain.currentSelectedRecord,
            isNew: this.domain.newRecord,
            modKeyData: this.domain.modKeyData,
            lowerList: this.domain.traceableBOMLowerGridData || [],
            ulMemoText: this.domain.ulMemoText,
            ulMemoTextEdited: this.domain.ulMemoTextEdited,
            businessUnit: this.userData.businessUnit,
            copyUlsn: this.domain.copyUlsn || null
        }

        return this.traceableBOMService.updateTraceableBOM(params).then(data => {
            if (data.message) {
                const message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentSelectedRecord = data.upperLevel;
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.traceableBOMUpperListGridData.indexOf(data.upperLevel);
                if (data.lowerLevels) {
                    this.domain.traceableBOMLowerGridData = data.lowerLevels;
                }
                this.domain.clearFlags();
            }
        });
    }

    toggleUpperLevelRecordStatus(status) {
        this.domain.currentSelectedRecord.rstatus = status;
        let params = {
            upper: this.domain.currentSelectedRecord,
            isNew: this.domain.newRecord,
            modKeyData: this.domain.modKeyData,
            lowerList: this.domain.traceableBOMLowerGridData || [],
            ulMemoText: this.domain.ulMemoText,
            ulMemoTextEdited: this.domain.ulMemoTextEdited,
            businessUnit: this.userData.businessUnit,
            copyUlsn: this.domain.copyUlsn || null
        }

        return this.traceableBOMService.updateTraceableBOM(params).then(data => {
            if (data.message) {
                const message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.traceableBOMUpperListGridData.splice(
                    this.domain.currentRecordIndex, 1
                );
                if (this.domain.traceableBOMUpperListGridData.length) {
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperListGridData[0];
                    this.domain.currentRecordIndex = 0;
                }
                this.domain.clearFlags();
            }
        });
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toggleUpperLevelRecordStatus('I');
                }
            });
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.traceableBOMUpperListGridData = this.domain.traceableBOMUpperListOriginalGridData;
    }

    updateMemoText() {
        this.domain.ulMemoTextEdited = true;
        this.dataChanged();
    }

    loadUlMemoText () {
        $('#instructionsMemo').attr('contenteditable', !this.isScreenReadOnly);
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.amCommonCriteriaDetailService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.amcommoncriteriadomain.memoText = data.memoHtml;
                    } else {
                        this.amcommoncriteriadomain.memoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.amcommoncriteriadomain.memoText = '';
            this.amcommoncriteriadomain.memoTextEdited = false;
            deferred.resolve();
        }

        return deferred.promise;
    }
}


export default TraceableBOMController;
