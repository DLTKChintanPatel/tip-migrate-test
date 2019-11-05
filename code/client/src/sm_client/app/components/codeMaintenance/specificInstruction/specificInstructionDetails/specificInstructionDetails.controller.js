// LINT_TAG 336E83C4CA62BC587A98FB5B845FE9FAA77B84971D8BE0E745CAAFBE20E5DBE9
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import lodash from 'lodash';

class SpecificInstructionDetailsController extends SpecificInstructionController {
    constructor ( specificInstructionDetailsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super( 'specificinstructiondetails', dataService, specificInstructionDomain, specificInstructionDetailsService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService );
        super.activate();
        this.specificInstructionDetailsService = specificInstructionDetailsService;
        this.domain = specificInstructionDomain;
        this.dataService = dataService;
        this.domain.reactivateDisable = false;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.initAttachmentBars();

        this.getSnSetUp ();
        let self = this;
        this.stateParams = $stateParams;
        $scope.$on( 'tip:logout', () => {
            $log.info( "specificInstructionDetail tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            } else {
                this.domain.goToFormViewWithSingleInst = false;
            }
        } else if (!this.$state.previousState.name.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

        if (this.stateParams.invokeCreateNew) {
            self.createNewSpecificInstruction(false, this.stateParams.initialValues ? this.stateParams.initialValues : {});
        }
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.saveData();
        } );
        $scope.$on( 'CREATE_SPECIFIC_INSTRUCTION', function ( event, args ) {
            self.createNewSpecificInstruction();
        } );
        $scope.$on( 'DELETE_SPECIFIC_INSTRUCTION', function ( event, args ) {
            self.deleteSpecificInstruction();
        } );
        $scope.$on( 'REACTIVATE_SPECIFIC_INSTRUCTION', function ( event, args ) {
            self.reactivateSpecificInstruction();
        } );
        $scope.$on( 'CANCEL_CHANGES', function ( event, args ) {
            self.cancelChanges();
        } );
        $scope.$on( 'COPY_HEADER', function ( event, args ) {
            self.createNewSpecificInstruction( true );
        } );
        $scope.$on( 'SPECIFIC_INSTRUCTION_RECORD_CHANGED', function ( event, arg ) {
            self.initializeVariables();
        } );
        $scope.$on( 'AUDIT_TRAIL', function ( event, args ) {
            self.openAuditTrailModal();
        } );
        if (this.domain.createNewRecord) {
            this.domain.createNewRecord = false;
            this.createNewSpecificInstruction();
        } else {
            this.initializeVariables();
        }
        $scope.$on( 'OPERATION_STEP_SELECTION_CHANGED', function ( event, args ) {
            self.broadCastToRefreshSpecList();
        });

        $scope.$on( 'CURRENT_OPERATION_SWITCH_TOGGLED', function ( event, args ) {
            if (self.domain.showCurrentOperationSelected == false) {
                self.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
            }
        });

        $scope.$on( 'MANUFACTURING_PLAN_RECORD_CHANGED', function ( event, args ) {
            self.domain.clearDomain();
            self.getOperationStepsOfRoutingUnderMFGPlan();
        });
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.width = '100%';
        // editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateSpecificInstructionText();
                }
            });
        };
        editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.specificInstructionRecord.specificInstruction',
            "readOnly": 'vm.screenIsViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '350px');
        }
    }

    reactivateSpecificInstruction () {
        this.specificInstructionRecord = angular.copy( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "A";
        this.domain.isDataModified = true;
        this.saveData();
    }

    createNewSpecificInstruction ( isForCopyHeader, initialValues ) {
        this.originalSpecificInstruction = this.domain.currentSelectedSpecificInstructionRecord;
        this.domain.currentSelectedSpecificInstructionRecord = {};
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        if (this.isFromMfgPlan
            && !this.isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !this.isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null) {
            this.specificInstructionRecord.planApprovalStatus = "NEW";
        } else {
            this.specificInstructionRecord.planApprovalStatus = "APPROVED";
        }
        this.specificInstructionRecord.snSpecInstructionsPk = 0;
        this.specificInstructionRecord.partNumber = isForCopyHeader ? this.originalSpecificInstruction.partNumber : ((initialValues && initialValues.partNumber) ? initialValues.partNumber : "");
        this.specificInstructionRecord.operationCode = isForCopyHeader ? this.originalSpecificInstruction.operationCode : ((initialValues && initialValues.operationCode) ? initialValues.operationCode : "");
        this.specificInstructionRecord.RStatus = "A";
        this.specificInstructionRecord.businessUnit = this.userData.businessUnit;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.workOrder = isForCopyHeader ? this.originalSpecificInstruction.workOrder : ((initialValues && initialValues.workOrder) ? initialValues.workOrder : "");
        this.specificInstructionRecord.partRevision = isForCopyHeader ? this.originalSpecificInstruction.partRevision : ((initialValues && initialValues.partRevision) ? initialValues.partRevision : "");
        this.specificInstructionRecord.specInstRev = 1;
        this.specificInstructionRecord.whoModified = this.userData.loginId;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.routeNumber = null;
        this.domain.isDataModified = false;
        if (this.isFromMfgPlan
            && !this.isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !this.isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                this.domain.currentSelectedSpecificInstructionRecord = angular.copy(this.originalSpecificInstruction);
                this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
                this.loadSpecificInstrucion();
                this.specificInstructionRecord.planApprovalStatus = "NEW";
                this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
                this.specificInstructionRecord.workOrder = 'N/A';
                this.specificInstructionRecord.snSpecInstructionsPk = 0;
                this.specificInstructionRecord.specInstRev = 1;
            }
            this.specificInstructionRecord.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber : "";
            this.specificInstructionRecord.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
            this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
            this.specificInstructionRecord.partNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.partNumber;
            this.specificInstructionRecord.partRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.partRevision;
            this.specificInstructionRecord.routeCode = this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode;
            this.specificInstructionRecord.routeNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.routeNumber;
            if (!this.specificInstructionRecord.routeCode) {
                this.specificInstructionRecord.routeNumber = "";
            }
            if (!this.objectIsEmpty(this.domain.selectedStep)) {
                this.specificInstructionRecord.operationCode = this.domain.selectedStep.operationCode;
                this.specificInstructionRecord.stepOrder = this.domain.selectedStep.stepOrder;
                this.specificInstructionRecord.stepOrderSub = this.domain.selectedStep.stepOrderSub;
                this.domain.isDataModified = true;
            }
        }
        this.dateModified = "";
        if ( isForCopyHeader ) {
            this.specificInstructionRecord.stepOrder = this.originalSpecificInstruction.stepOrder;
            this.specificInstructionRecord.stepOrderSub = this.originalSpecificInstruction.stepOrderSub;
            this.specificInstructionRecord.routeCode = this.originalSpecificInstruction.routeCode;
            this.specificInstructionRecord.routeNumber = this.originalSpecificInstruction.routeNumber;
        } else if (initialValues) {
            this.specificInstructionRecord.stepOrder = (initialValues && initialValues.stepOrder) ? initialValues.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = (initialValues && initialValues.stepOrderSub) ? initialValues.stepOrderSub : null;
        } else if (this.domain.operationStepFromRouting) {
            this.specificInstructionRecord.operationCode = this.domain.operationStepFromRouting.operationCode;
            this.specificInstructionRecord.stepOrder = this.domain.operationStepFromRouting.stepOrder;
            this.specificInstructionRecord.stepOrderSub = this.domain.operationStepFromRouting.stepOrderSub;
            this.domain.operationStepFromRouting = null;
        } else if (this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) || this.domain.isSpecficInstructionAddToPlan == false) {
            this.specificInstructionRecord.stepOrder = this.specificInstructionRecord.stepOrder ? this.specificInstructionRecord.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = this.specificInstructionRecord.stepOrderSub ?
                this.specificInstructionRecord.stepOrderSub : null;
        }
        this.initAttachmentBars();
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.isSpecificInstructionCommentUpdated = false;
        this.domain.isCreatingNewSpecificInstruction = true;
        this.screenIsViewOnly = false;
        this.domain.isCopyHeaderDisable = true;

        if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
            this.domain.isDataModified = true;
            this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
        } else {
            this.specificInstructionRecord.specificInstruction = '';
        }
    }

    cancelChanges () {
        this.domain.currentSelectedSpecificInstructionRecord = angular.copy( this.originalSpecificInstruction );
        this.initializeVariables();
        this.domain.isDataModified = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.domain.isSpecficInstructionAddToPlan = false;
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = angular.copy( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.domain.isDataModified = true;
        this.saveData();
    }

    initializeVariables () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.isCopyHeaderDisable = false;
        this.domain.reactivateDisable = false;
        this.domain.auditTrailDisable = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
        this.originalSpecificInstruction = angular.copy( this.specificInstructionRecord );
        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
        this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
        this.specificInstructionAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrp;
        this.originalRStatus = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord.RStatus : 'A';
        this.checkForEditable();
        this.loadSpecificInstrucion();
    }

    canCreateSpecificInstruction() {
        return !(
            !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType ||
            this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V" ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW')
        );
    }

    checkForEditable () {
        this.screenIsViewOnly = false;
        if ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else {
            this.screenIsViewOnly = this.specificInstructionRecord.RStatus == "I"
                || !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType
                || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V"
                || this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)
                || this.isNullOrEmpty(this.domain.currentSelectedSpecificInstructionRecord.operationCode)
                || (this.domain.currentSelectedSpecificInstructionRecord.planNumber != null && !this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber > 0)
                || (this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber != this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber);
            $('#specificInstructionsText').attr('contenteditable', !this.screenIsViewOnly);
            this.domain.deleteDisable = this.screenIsViewOnly;
            this.domain.recreateDisable = !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V" || this.screenIsViewOnly;
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.isCopyHeaderDisable = !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V" || !this.specificInstructionRecord.operationCode || this.screenIsViewOnly;
        }
        if (this.isInMfgPlanSpecificInstruction()) {
            let planApprovalStatus = this.domain.currentSelectedSpecificInstructionRecord.planApprovalStatus;
            let manufacturingPlansPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            let specificInstructionsPlanNumber = this.domain.currentSelectedSpecificInstructionRecord.planNumber;
            let condition = planApprovalStatus != 'NEW' || manufacturingPlansPlanNumber != specificInstructionsPlanNumber;
            this.screenIsViewOnly |= condition;
        }
        this.visibleAttachmentSettings.isViewOnly = this.screenIsViewOnly;
        this.specificInstructionAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    openAuditTrailModal () {
        if ( this.domain.currentSelectedSpecificInstructionRecord.specInstSn && this.domain.currentSelectedSpecificInstructionRecord.specInstSn > 0 ) {
            let self = this;
            this.specificInstructionAuditTrailListGridContainer = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER;
            this.specificInstructionAuditTrailListGenericName = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME;
            this.specificInstructionAuditTrailListGridData = [];
            this.specificInstructionAuditTrailListGridCanEdit = false;
            this.specificInstructionAuditTrailSelectedRecord = {};
            this.currentSpecificInstructionAuditTrailGridResults = [];
            this.qyeryButton = false;
            this.auditTrailFirstLoad = true;
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.specificInstructionAuditTrailListGridData,
                "paginate": false
            } );

            angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
            let params = {
                "businessUnit":       this.domain.currentSelectedSpecificInstructionRecord.businessUnit,
                "specInstSn":         this.domain.currentSelectedSpecificInstructionRecord.specInstSn,
                "includeAllRevision": true
            };
            this.specificInstructionDetailsService.getSpecificInstructionAuditTrail( params ).then( data =>{
                if ( data.message ) {
                    self.warningMessage = data.message;
                    angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
                } else {
                    self.specificInstructionAuditTrailListGridConfig = self.listAuditTrailGetGridConfig( self );
                    if ( data.specificInstructionList ) {
                        self.specificInstructionAuditTrailListGridData = data.specificInstructionList;
                    } else {
                        self.specificInstructionAuditTrailListGridData = [];
                    }
                }
            } );
        }
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.specificInstructionDetailsService.getAuditTrailListGridColumns( self.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring( self, self.specificInstructionAuditTrailListGridContainer, self.specificInstructionAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.specificInstructionAuditTrailListGridContainer, self.specificInstructionAuditTrailListGenericName, self.specificInstructionAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.specificInstructionAuditTrailListGridContainer );

            if ( self.specificInstructionAuditTrailListGridData.length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData( 0 )[0];
                    if ( self.specificInstructionAuditTrailRowData ) {
                        this.specificInstructionAuditTrailSelectedRecord = self.specificInstructionAuditTrailRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );
                self.currentSpecificInstructionAuditTrailGridResults = self.mapSource.store()._array;
                if ( filter || sortOptions ) {
                    self.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self.currentSpecificInstructionAuditTrailGridResults = items;
                            if ( !self.auditTrailFirstLoad ) {
                                self.currentRecordIndex = 0;
                                self.specificInstructionAuditTrailSelectedRecord = self.currentSpecificInstructionAuditTrailGridResults[self.currentRecordIndex];
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad = false;
                            }
                        } );
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.specificInstructionAuditTrailSelectedRecord = e.data;
            this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf( e.data );
            this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
            this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
            this.loadSpecificInstrucionForAuditTrail();
        };

        return gridConfig;
    }

    loadSpecificInstrucionForAuditTrail () {
        if ( this.specificInstructionAuditTrailSelectedRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.memoHtml;
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.specificInstruction = '';
            }
        }
    }

    changeAuditTrailSelectedRow () {
        let dataGrid = getGridInstance( this.specificInstructionAuditTrailListGridContainer );
        dataGrid.selectRows( this.specificInstructionAuditTrailSelectedRecord, false );
    }
    initAttachmentBars () {
        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "SN",
            "canInsertAttachment":    true,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "insertFileOnly":         true
        };
        this.specificInstructionAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.auditTrailVisibleAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.specificInstructionAuditTrailAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.specificInstructionAttachmentSettings );
        this.setupAttachBars( this.auditTrailVisibleAttachmentSettings );
        this.setupAttachBars( this.specificInstructionAuditTrailAttachmentSettings );
    }

    saveVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrpViewable = attachmentGrp;
    }

    saveSpecificInstructionVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrp = attachmentGrp;
    }

    loadSpecificInstrucion () {
        if ( this.specificInstructionRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionRecord.specInstMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.isSpecificInstructionCommentUpdated = false;
                        self.specificInstructionRecord.specificInstruction = data.memoHtml;
                    } );
            } else {
                self.specificInstructionRecord.specificInstruction = '';
            }
        }
    }

    updateSpecificInstructionText () {
        this.domain.dataModified();
        this.isSpecificInstructionCommentUpdated = true;
        console.log( this.specificInstructionRecord.specificInstruction );
    }

    saveData () {
        if ( this.specificInstructionRecord && this.specificInstructionRecord.operationCode ) {
            if ( this.domain.isDataModified ) {
                let params = {};
                if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                    params =  {
                        "snSpecificInstruction":              this.domain.currentSelectedSpecificInstructionRecord,
                        "isSpecificInstructionDetailUpdated": true,
                        "businessUnit":                       this.userData.businessUnit,
                        "isFromManufacturingPlan":            true
                    };
                } else {
                    params = {
                        "isSpecificInstructionDetailUpdated":  true,
                        "isSpecificInstructionCommentUpdated": this.isSpecificInstructionCommentUpdated,
                        "specificInstructionCommentText":      this.specificInstructionRecord.specificInstruction,
                        "snSpecificInstruction":               this.specificInstructionRecord
                    };
                }
                this.specificInstructionDetailsService.saveOrUpdateSpecificInstructionData( params ).then( data =>{
                    if ( data.message == "DUPLICATE_SPECIFIC_INSTRUCTION" ) {
                        this.warningMessage = this.vari[0][data.message];
                        angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
                    } else if ( data.message == "NO_DATA_CHANGES" ) {
                        this.domain.isDataModified = false;
                        this.domain.saveDataDisable = true;
                        console.log( "NO DATA CHANGES" );
                    } else if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
                    } else {
                        this.domain.isCreatingNewSpecificInstruction = false;
                        this.domain.isDataModified = false;
                        this.domain.saveDataDisable = true;
                        this.domain.isCopyHeaderDisable = false;
                        this.specificInstructionRecord = data.snSpecificInstruction;
                        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
                        this.updateSpecificInstructionGridData ();
                        this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionRecord;
                        this.originalSpecificInstruction = angular.copy( this.specificInstructionRecord );
                        this.loadSpecificInstrucion();
                        this.checkForEditable();
                        this.domain.isSpecficInstructionAddToPlan = false;
                    }
                } );
            }
        } else {
            this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
            angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
        }
    }

    updateSpecificInstructionGridData () {
        if ( this.specificInstructionRecord.specInstRev > 1 ) {
            if ( this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length > 0 ) {
                let rowIndex = this.domain.specificInstructionGridData.indexOf( this.domain.currentSelectedSpecificInstructionRecord );
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                        this.domain.specificInstructionGridData[rowIndex] = this.specificInstructionRecord;
                    } else {
                        this.domain.specificInstructionGridData.splice( rowIndex, 1 );
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                    this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                }
            } else if ( this.domain.specificInstructionGridData && this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
            }
            if ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0 ) {
                let rowIndex = this.domain.currentSpecificInstructionGridResults.indexOf( this.domain.currentSelectedSpecificInstructionRecord );
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                        this.domain.currentSpecificInstructionGridResults[rowIndex] = this.specificInstructionRecord;
                    } else {
                        this.domain.currentSpecificInstructionGridResults.splice( rowIndex, 1 );
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                    this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
                }
            } else if ( this.domain.currentSpecificInstructionGridResults && this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            }

            if ( this.specificInstructionRecord.RStatus == 'I' && this.originalRStatus == 'A') {
                this.domain.currentSelectedSpecificInstructionRecord = {};
                this.specificInstructionRecord = {};
                if (this.isInMfgPlanSpecificInstruction()) {
                    this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist');
                } else {
                    this.state.go('app.codemaintenance.specificinstruction.specificinstructionlist');
                }
            } else if ( this.specificInstructionRecord.RStatus == 'A' && this.originalRStatus == 'I') {
                this.domain.currentSelectedSpecificInstructionRecord = {};
                this.specificInstructionRecord = {};
                this.$state.go( this.urlNavigateToList );
            }
        } else {
            if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            } else if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            }
        }
    }

    getSnSetUp () {
        this.specificInstructionDetailsService.getSnSetup().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#specificInstructionDetailsWarningModal" ).modal( 'show' );
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
    }

    warningModalClickOk () {
        if ( this.domain.isCreatingNewSpecificInstruction && this.vari[0].ENTER_OPERATION_CODE == this.warningMessage ) {
            setTimeout( function () {
                $( "#operationCodeField" ).focus();
            }, 250 );
        }
        if (this.domain.isCreatingNewSpecificInstruction && this.vari[0].PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING == this.warningMessage) {
            setTimeout(function () {
                $("#specificInstructionRouteCodeTextField").focus();
            }, 250);
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.checkGoingToStateToSaveModifiedData() && (this.domain.isDataModified || this.domain.isCreatingNewSpecificInstruction)) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#specificInstructionDetailsWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SpecificInstructionDetailsController;
