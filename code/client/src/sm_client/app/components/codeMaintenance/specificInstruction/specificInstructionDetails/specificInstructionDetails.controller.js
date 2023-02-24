// LINT_TAG 38129B1EFE197E691469B8DF3ACF3E0D34117664A30C88D0D3A9C3F82C60628B
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import lodash from 'lodash';
import { openAssetFamilyFindForm } from "../../../common/assetFamilyFindForm/assetFamilyFindForm.controller";
import { openAssetNumberFindForm } from "../../../common/assetNumberFindForm/assetNumberFindForm.controller";
import { openOperationUpdateForm } from '../../../common/operationUpdateForm/operationUpdateForm.controller';

class SpecificInstructionDetailsController extends SpecificInstructionController {
    constructor ( specificInstructionDetailsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService, $compile ) {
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
        this.timeout = $timeout;
        this.$scope = $scope;
        this.$compile = $compile;
        this.customDataCaptureView = [];
        this.summerNoteFonts = [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Open Sans", "Tahoma", "Times New Roman", "Verdana" ];
        this.summerNoteConfig = this.getSummerNoteConfig();

        this.customElementData = {};
        this.buildElementsList = {};
        this.originalTimeLapseEvents = [];
        this.stateParams = $stateParams;

        this.initializeCustomVariable();
        // $('#summernote').summernote('disable');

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

        if (this.displaySpecInstHeader == null) {
            this.displaySpecInstHeader = true;
        }

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            } else {
                this.domain.goToFormViewWithSingleInst = false;
            }
        } else if (!this.$state.previousState.name.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
            this.displaySpecInstHeader = false;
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
            self.openReactivateConfirmModal();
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
        $scope.$on( 'ESCAPE_PRESSED_MODAL_CLOSED', function ( event, arg ) {
            self.dataSegmentFindFormClickCancel();
        } );
        if (this.domain.createNewRecord) {
            this.timeout(() => {
                this.domain.createNewRecord = false;
                this.createNewSpecificInstruction();
            }, 0);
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

        this.recordAssetGroupsGridContainer = this.enums.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
    }

    getSummerNoteConfig() {
        let self = this;
        let config = {
            'fontNames': [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Open Sans", "Tahoma", "Times New Roman", "Verdana" ],
            'toolbar':   [
                [ 'headline', [ 'style' ] ],
                [ 'style', [ 'bold', 'italic', 'underline', 'superscript', 'subscript', 'strikethrough', 'clear' ] ],
                [ 'fontface', [ 'fontname' ] ],
                [ 'textsize', [ 'fontsize' ] ],
                [ 'color', [ 'color' ] ],
                [ 'alignment', [ 'ul', 'ol', 'paragraph', 'lineheight' ] ],
                [ 'height', [ 'height' ] ],
                //[ 'table', [ 'table' ] ],
                [ 'insert', [ 'link', 'picture', 'video', 'hr' ] ],
                [ 'view', [ 'fullscreen' ] ]
            ],
            'callbacks': {
                // "onKeyup": function(e) {
                //     console.log('Key is released:', e.keyCode);
                // },
                "onChange": function(contents, $editable) {
                    if (self.domain.isDataModified == false) {
                        self.updateSpecificInstructionText();
                        //$('#summernote').summernote('insertText', '');
                    }
                    if (contents.includes('font-family')) {
                        let allSelector = $editable[0].children;
                        for (let selector of allSelector) {
                            self.findSubSelectorAndSetFont(selector);
                        }
                    }
                },
            },
            'popover': {
                "image": [],
                "link":  [],
                "air":   []
            },
            'disableDragAndDrop': true
        };
        return config;
    }

    findSubSelectorAndSetFont(selector) { /// simple DFS approach
        if (selector.style.fontFamily) {
            selector.style.fontFamily = this.replaceFont(selector.style.fontFamily);
        }
        let subSelectors = selector.children;
        for (let subSelector of subSelectors) {
            if (subSelector.children.length > 0) {
                this.findSubSelectorAndSetFont(subSelector);
            }
        }
    }

    replaceFont(font) {
        font = font ? font.replace("\"", "").replace("'", "") : null;
        if (font && !this.summerNoteFonts.includes(font)) {
            return "Open Sans";
        }
        return font;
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
            // "value":    'vm.specificInstructionRecord.specificInstruction',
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

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SPECIFIC_INSTRUCTION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSpecificInstruction();
                }
            });
    }

    reactivateSpecificInstruction () {
        this.specificInstructionRecord = angular.copy( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "A";
        this.domain.isDataModified = true;
        this.saveData();
    }

    createNewSpecificInstruction ( isForCopyHeader, initialValues ) {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader = true;
        }
        this.domain.isNew = true;
        this.originalSpecificInstruction = this.domain.currentSelectedSpecificInstructionRecord;
        this.domain.currentSelectedSpecificInstructionRecord = {};
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        this.customDataCaptureView = [];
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
        this.specificInstructionRecord.operationCode = isForCopyHeader ? this.originalSpecificInstruction.operationCode : ((initialValues && initialValues.operationCode) ? initialValues.operationCode : ((this.domain && this.domain.operationCodeToUse) ? this.domain.operationCodeToUse : ""));
        this.specificInstructionRecord.RStatus = "A";
        this.specificInstructionRecord.businessUnit = this.userData.businessUnit;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.workOrder = isForCopyHeader ? this.originalSpecificInstruction.workOrder : ((initialValues && initialValues.workOrder) ? initialValues.workOrder : this.isFromMfgPlan ? this.domain.snSetupObj.substWorkOrder : "");
        this.specificInstructionRecord.partRevision = isForCopyHeader ? this.originalSpecificInstruction.partRevision : ((initialValues && initialValues.partRevision) ? initialValues.partRevision : this.domain.snSetupObj.substPartRevSpecInst);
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
                this.specificInstructionRecord.workOrder = this.domain.snSetupObj.substWorkOrder;
                this.specificInstructionRecord.snSpecInstructionsPk = 0;
                this.specificInstructionRecord.specInstRev = 1;
            }
            this.specificInstructionRecord.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber : "";
            this.specificInstructionRecord.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
            this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
            this.specificInstructionRecord.partNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.partNumber;
            this.specificInstructionRecord.partRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.partRevision;
            this.specificInstructionRecord.routeCode = this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode;
            this.specificInstructionRecord.routeNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.routeNumberOfRouteCode;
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
        this.originalRStatus = 'A';

        if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
            this.domain.isDataModified = true;
            this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit;
            if (!this.isInMfgPlanSpecificInstruction()) {
                // if adding to plan save instruction right away
                this.saveData();
            } else {
                this.checkForEditable();
            }
        } else {
            this.specificInstructionRecord.specificInstruction = '';
            this.isSpecificInstructionCommentUpdated = true;
            this.specificInstructionRecord.recordChanged = "F";
            this.timeout( function () {
                $('.note-editable').attr('contenteditable', true);
                $('.note-editable').on('drop', (event) => {
                    event.preventDefault();
                });
                $('#summernote').summernote('enable');
            }, 500 );
        }
    }

    cancelChanges () {
        this.domain.currentSelectedSpecificInstructionRecord = angular.copy( this.originalSpecificInstruction );
        this.initializeVariables();
        //this.domain.isDataModified = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.domain.isSpecficInstructionAddToPlan = false;
        this.domain.isNew = false;
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader = false;
        }
    }

    toggleSpecInstHeader() {
        this.displaySpecInstHeader = !this.displaySpecInstHeader;
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = angular.copy( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.domain.isDataModified = true;
        this.saveData();
    }

    shouldUpdateRecordChangeField() {
        return this.specificInstructionRecord
        && this.specificInstructionRecord.planRevision > 1
        && this.specificInstructionRecord.snSpecInstructionsPk > 0; // default value is false, so should not update record changed while creating new record
    }

    updateRecordChangedField() {
        if (this.shouldUpdateRecordChangeField()) {
            this.specificInstructionRecord.recordChanged = "T";
        }
    }

    initializeVariables () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = !this.canCreateSpecificInstruction();
        this.domain.deleteDisable = !this.canEditSpecInst();
        this.domain.isCopyHeaderDisable = false;
        this.domain.reactivateDisable = !this.canEditSpecInst() || this.domain.accessType != 'E';
        this.domain.auditTrailDisable = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
        this.originalSpecificInstruction = angular.copy( this.specificInstructionRecord );
        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
        this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
        this.visibleAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit;
        this.specificInstructionAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrp;
        this.specificInstructionAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit;
        this.originalRStatus = !this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord) ? this.domain.currentSelectedSpecificInstructionRecord.RStatus : 'A';
        this.checkForEditable();
        this.loadSpecificInstrucion();
    }

    checkForEditable () {
        this.screenIsViewOnly = false;
        if ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 && !this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else {
            this.screenIsViewOnly = this.specificInstructionRecord.RStatus == "I"
                || this.domain.accessType != 'E'
                || this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)
                || this.isNullOrEmpty(this.domain.currentSelectedSpecificInstructionRecord.operationCode)
                || (this.domain.currentSelectedSpecificInstructionRecord.planNumber != null && !this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber > 0)
                || (this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber != this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber)
                || (this.isFromMfgPlan && this.userData.menuAccessMap.SFEfrmManufacturingPlan822 && this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')
                || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
                || !this.canEditSpecInst();
            $('#specificInstructionsText').attr('contenteditable', !this.screenIsViewOnly);
            this.domain.deleteDisable = this.screenIsViewOnly;
            this.domain.recreateDisable = this.domain.accessType != 'E' || this.screenIsViewOnly;
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.isCopyHeaderDisable = this.domain.accessType != 'E' || !this.specificInstructionRecord.operationCode || this.screenIsViewOnly;
        }
        if (this.isInMfgPlanSpecificInstruction()) {
            let planApprovalStatus;
            let specificInstructionsPlanNumber;
            if (!this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)) {
                planApprovalStatus = this.domain.currentSelectedSpecificInstructionRecord.planApprovalStatus;
                specificInstructionsPlanNumber = this.domain.currentSelectedSpecificInstructionRecord.planNumber;
            }
            let manufacturingPlansPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            let condition = planApprovalStatus != 'NEW'
            || manufacturingPlansPlanNumber != specificInstructionsPlanNumber
            || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus != 'A';
            this.screenIsViewOnly |= condition;
        }
        this.visibleAttachmentSettings.isViewOnly = this.screenIsViewOnly || this.domain.isSpecficInstructionAddToPlan || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit);
        this.specificInstructionAttachmentSettings.isViewOnly = this.screenIsViewOnly || this.domain.isSpecficInstructionAddToPlan || this.specificInstructionRecord.businessUnit != this.userData.businessUnit;
        this.timeout(() => {
            if (this.screenIsViewOnly || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
                $('.note-editable').attr('contenteditable', false);
                $('#summernote').summernote('disable');
                this.enableSummerNoteFullScreenButton();
            } else {
                $('.note-editable').attr('contenteditable', true);
                $('.note-editable').on('drop', (event) => {
                    event.preventDefault();
                });
                $('#summernote').summernote('enable');
            }
            this.domain.isDataModified = false;
        }, 500);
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

                self.loadSpecificInstrucionForAuditTrail();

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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.specificInstructionAuditTrailSelectedRecord = e.data;
                this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf( e.data );
                this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
                this.auditTrailVisibleAttachmentSettings.businessUnit = this.specificInstructionAuditTrailSelectedRecord.businessUnit;
                this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
                this.specificInstructionAuditTrailAttachmentSettings.businessUnit = this.specificInstructionAuditTrailSelectedRecord.businessUnit;
                this.loadSpecificInstrucionForAuditTrail();
            }
        };

        return gridConfig;
    }

    loadCustomElementForAuditTrial() {
        if (this.specificInstructionAuditTrailSelectedRecord) {
            let params = {
                "moduleFk":   this.specificInstructionAuditTrailSelectedRecord.snSpecInstructionsPk,
                "moduleRev":  this.specificInstructionAuditTrailSelectedRecord.specInstRev,
                "moduleName": "SNS",
                "screenName": "specificInstructions"
            };
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                $log.info("params: ", params);
                this.specificInstructionDetailsService.getAllCustomElements(params).then(data => {
                    $log.info("getAllCustomElements: ", data);
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#operationCustomDataCaptureWarningModal').modal('show');
                    } else {
                        if (data.elements && data.elements.length > 0) {
                            data.elements.forEach( (element, index) => {
                                if (!isNaN(element.elementId)) {
                                    element.elementId = -1 * element.elementId;
                                }  else {
                                    element.elementId = "-1" + element.elementId;
                                }
                                element.embeddedHtml = true;
                                element.isVisible = true;
                                element.isReadOnly = true;
                                element.updateElement = true;
                                element.isRequired = element.isRequired == 'T' ? true : false;
                                element.id = element.elementId;
                                element.isViewOnlyUser = true;
                                element.isRequiredCheckboxDisabled = true;
                                if (element.elementType === 'attachmentbarWithTextarea') {
                                    if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                        element.attachmentSettings.isViewOnly = true;
                                    } else {
                                        element.attachmentSettings = {
                                            "isViewOnly": true
                                        };
                                    }
                                }
                                if (element.attributes && element.elementType != 'timeLapseEvent') {
                                    let lData = JSON.parse(element.attributes);
                                    lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                                    lData.tempNumMinValue = angular.copy(lData.numMinValue);
                                    lData.numMaxValue = null;
                                    lData.numMinValue = null;
                                    for (let key in lData) {
                                        element[key] = lData[key];
                                    }
                                }
                            });
                            for (var i = 0; i < data.elements.length; i++) {
                                if (data.elements[i].elementType === 'timeLapseEvent') {
                                    this.prepareTimeLapseEvent(data.elements[i], false, i);
                                }
                                if (data.elements[i].elementType == "recordAsset") {
                                    this.processRecordAssetGroupInfo(data.elements[i]);
                                    this.prepareSubElementsForRecordAsset(data.elements[i]);
                                }
                                if (data.elements[i].elementType === 'customDataCalculation') {
                                    if (data.elements[i].customGrid) {
                                        this.customDataCalcGridData[data.elements[i].elementId] = data.elements[i].customGrid;
                                    } else {
                                        this.customDataCalcGridData[data.elements[i].elementId] = [];
                                    }
                                }
                            }
                            data.elements.forEach(item => {
                                this.setAssetRecordSpecData(item);
                                this.setAssetRecordTypeElementLabel(item);
                            });
                            this.auditTrailCustomDataCaptureView = data.elements;
                            this.buildCustomDataElements(true);
                        }
                        this.domain.cancelDataModified(this);
                    }
                });
            }
        }
    }

    loadSpecificInstrucionForAuditTrail () {
        if ( this.specificInstructionAuditTrailSelectedRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.specificInstructionAuditTrailSelectedRecord.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        let numberPattern = /id="\d+"/g;
                        let ids = data.memoHtml.match(numberPattern) || [];
                        for (let i = 0; i < ids.length; i++) {
                            let negativeId = ids[i].replace('="', '="-');
                            data.memoHtml = data.memoHtml.replace(ids[i], negativeId);
                        }
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.memoHtml;
                        self.loadCustomElementForAuditTrial();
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
            "isViewOnly":              false,
            "moduleType":              "SN",
            "canInsertAttachment":     true,
            "maxAttachmentSize":       0,
            "allowProprietary":        false,
            "canShowProprietary":      false,
            "businessUnit":            "",
            "attachmentGrp":           0,
            "viewingDoc":              false,
            "excludeDocRev":           true,
            "requirePagesForPdfFiles": true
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
        this.domain.allAttachmentBarSettings = [
            this.visibleAttachmentSettings,
            this.specificInstructionAttachmentSettings
        ];
    }

    saveVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrpViewable = attachmentGrp;
        this.updateRecordChangedField();
    }

    saveSpecificInstructionVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrp = attachmentGrp;
        this.updateRecordChangedField();
    }

    loadSpecificInstrucion () {
        this.specificInstructionRecord.specificInstruction = "";
        if ( this.specificInstructionRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionRecord.specInstMtsn,
                "businessUnit": this.specificInstructionRecord.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.isSpecificInstructionCommentUpdated = false;
                        data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                        self.specificInstructionRecord.specificInstruction = angular.copy(data.memoHtml);
                        self.loadElements();
                        self.domain.cancelDataModified(self);
                    } );
            } else {
                self.specificInstructionRecord.specificInstruction = '';
                self.domain.cancelDataModified(self);
            }
            this.timeout(() => {
                if (this.screenIsViewOnly || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
                    $('.note-editable').attr('contenteditable', false);
                    $('#summernote').summernote('disable');
                    this.enableSummerNoteFullScreenButton();
                } else {
                    $('.note-editable').attr('contenteditable', true);
                    $('.note-editable').on('drop', (event) => {
                        event.preventDefault();
                    });
                    $('#summernote').summernote('enable');
                }
                this.domain.isDataModified = false;
            }, 500);
        }
    }

    updateSpecificInstructionText () {
        if (!this.screenIsViewOnly) {
            this.domain.dataModified();
            this.isSpecificInstructionCommentUpdated = true;
        }
    }

    saveData () {
        if ( this.specificInstructionRecord && this.specificInstructionRecord.operationCode ) {
            if ( this.domain.isDataModified || this.domain.isNew ) {
                let elementSpecs = this.updateRecordsToElementsRelation();
                let params = {};
                if (!this.isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                    params =  {
                        "snSpecificInstruction":              this.domain.currentSelectedSpecificInstructionRecord,
                        "isSpecificInstructionDetailUpdated": true,
                        "businessUnit":                       this.userData.businessUnit,
                        "isFromManufacturingPlan":            true,
                        "mfgPlanBusinessUnit":                this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
                    };
                } else {
                    if (this.isSpecificInstructionCommentUpdated) {
                        this.updateRecordChangedField();
                    }
                    params = {
                        "isSpecificInstructionDetailUpdated":  true,
                        "isSpecificInstructionCommentUpdated": this.isSpecificInstructionCommentUpdated,
                        "specificInstructionCommentText":      this.updateHtml5ToSave(),
                        "snSpecificInstruction":               this.specificInstructionRecord
                    };
                }
                if (this.specificInstructionRecord.workOrder && this.specificInstructionRecord.workOrder != 'N/A' && this.specificInstructionRecord.snSpecInstructionsPk == 0) {
                    this.dataService.addMRUEntry('workOrderMRU', this.specificInstructionRecord.workOrder);
                }
                if (this.specificInstructionRecord.partNumber && this.specificInstructionRecord.snSpecInstructionsPk == 0) {
                    this.dataService.addMRUEntry('partNumberMRU', this.specificInstructionRecord.partNumber);
                }
                this.specificInstructionDetailsService.saveOrUpdateSpecificInstructionData( params ).then( data =>{
                    if ( data.message == "DUPLICATE_ACTIVE_SPECIFIC_INSTRUCTION" ) {
                        this.warningMessage = this.vari[0][data.message];
                        angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
                    } else if ( data.message == "NO_DATA_CHANGES" ) {
                        this.domain.isDataModified = false;
                        this.domain.isNew = false;
                        this.domain.saveDataDisable = true;
                        console.log( "NO DATA CHANGES" );
                    } else if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
                    } else {
                        if (this.isInMfgPlanSpecificInstruction() && (this.domain.isCreatingNewSpecificInstruction == true || this.domain.isSpecficInstructionAddToPlan == true)) {
                            this.$scope.$emit("HIDE_HEADER", "HIDE_HEADER");
                        }
                        this.domain.isCreatingNewSpecificInstruction = false;
                        this.domain.isDataModified = false;
                        this.domain.isNew = false;
                        this.domain.saveDataDisable = true;
                        this.domain.auditTrailDisable = false;
                        this.domain.isCopyHeaderDisable = true;
                        data.snSpecificInstruction.specificInstruction = angular.copy(this.specificInstructionRecord.specificInstruction);
                        this.specificInstructionRecord = data.snSpecificInstruction;
                        if (this.currentInstOpPk) {
                            this.specificInstructionRecord.goperationPk = this.currentInstOpPk;
                        }
                        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
                        this.saveUpdateElementsRelation(elementSpecs);
                        this.updateSpecificInstructionGridData ();
                        this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionRecord;
                        this.originalSpecificInstruction = angular.copy( this.specificInstructionRecord );
                        //this.loadSpecificInstrucion();
                        this.checkForEditable();
                        this.domain.isSpecficInstructionAddToPlan = false;
                        this.domain.cancelDataModified(this);
                    }
                } );
            }
        } else {
            this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
            angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
        }
    }

    updateRecordsToElementsRelation() {
        var elements = document.getElementsByClassName("customElement");
        let elementIds = [];
        let elementList = [];
        for (var i = 0; i < elements.length; i++) {
            let elementId = Number(this.getElementIdFromID(elements[i].id));
            if (elementIds.indexOf(elementId) === -1 && elementId != 0) {
                elementIds.push(elementId);
                var elts = this.customDataCaptureView.filter(x => x.elementId  == elementId);
                elts.forEach(element => {
                    let elementSpecData = {};
                    elementSpecData.elementId = elementId;
                    elementSpecData.isRequired = element.isRequired ? "T" : "F";
                    if (element.elementType == "recordAsset" && this.segmentRecord.assetInputType != "undefined" &&  element.assetInputType != "undefined") {
                        elementSpecData.recordAssetGroupsGrid = element.recordAssetGroupsGrid;
                        elementSpecData.recordAssetGroupsGrid.forEach(item => {
                            item.screenName = "specificInstructions";
                            item.GUiElementsId = element.elementId;
                        });
                    }
                    elementList.push(elementSpecData);
                });
            }
        }
        return elementList;
    }

    getElementIdFromID(id) {
        return id && isNaN(id) ? id.split('-', 1)[0] : id;
    }

    updateHtml5ToSave() {
        let saveHtml = "";
        //saveHtml = angular.copy(this.specificInstructionRecord.specificInstruction);
        saveHtml = $('#summernote').summernote('code');
        var elements = document.getElementsByClassName("customElement");
        for (var i = 0; i < elements.length; i++) {
            if (this.getElementIdFromID(elements[i].id) != 0) {
                saveHtml = saveHtml.replace( elements[i].innerHTML, "" );
                // remove all divs that is outside of the element span
                let wrapped = $("<div>" + saveHtml + "</div>");
                wrapped.find('div.atchbar').remove();
                wrapped.find('div#cdc-' + elements[i].id).remove();
                wrapped.find('div#tle-' + elements[i].id).remove();
                saveHtml  = wrapped.html();
            }
        }
        // remove comment tags from the html string
        saveHtml = saveHtml.replace(/<!--.*?-->/g, "");
        // remove unnecesary white spaces between the tags
        saveHtml = saveHtml.replace(/>[\s]*(&|<)/g, ">$1");
        saveHtml = this.removeDeleteButtonFromSpecInst(saveHtml);

        // Remove invalid dotted border space holder
        while (saveHtml.includes('<span style="padding-top:12px"')) {
            //only a single span with the custom element id will be saved in db
            // all other html elements need to be cleared before saving, they will be added on runtime while rendering the instructon
            let startIdx = saveHtml.indexOf('<span style="padding-top:12px"');
            //closing tags of tipquai
            let closingString = "</tipqaui></span></span></span></span>";
            let endIdx = saveHtml.substring(startIdx).indexOf(closingString);
            saveHtml = saveHtml.replace(saveHtml.substring(startIdx, startIdx + endIdx + closingString.length), "");
        }

        return saveHtml;
    }

    saveUpdateElementsRelation(elementSpecs) {
        let operationTimeLapseDataList = [];
        let params = {
            "enableDataCapture": true,
            "moduleFk":          this.specificInstructionRecord.snSpecInstructionsPk,
            "moduleRev":         this.specificInstructionRecord.specInstRev,
            "moduleName":        "SNS",
            "loginId":           this.userData.loginId,
            "elementSpecData":   elementSpecs,
            "screenName":        "specificInstructions",
            "businessUnit":      this.userData.businessUnit
        };
        this.specificInstructionDetailsService.updateRecordsToElementsRelation( params ).then( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#specificInstructionDetailsWarningModal' ).modal( 'show' );
            } else {
                for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                    if ( this.customDataCaptureView[i].elementType === 'timeLapseEvent' ) {
                        let operationTimeLapseData = [];
                        operationTimeLapseData = this.getOperationTimeLapseDataList(this.customDataCaptureView[i]);
                        if ( operationTimeLapseData && operationTimeLapseData.length > 0 ) {
                            operationTimeLapseDataList = operationTimeLapseDataList.concat(operationTimeLapseData);
                        }
                    }
                }
                let params = {
                    "operationCode": this.specificInstructionRecord.operationCode,
                    "planNumber":    this.specificInstructionRecord.planNumber,
                    "planRevision":  this.specificInstructionRecord.planRevision,
                    "businessUnit":  this.userData.businessUnit
                };
                this.dataService.getOperationCodeByPlanAndOperation(params).then(result1 => result1.data).then(data1 => {
                    if (data1.message) {
                        this.warningMessage = this.getVariMessage(data1.message);
                        angular.element( '#specificInstructionDetailsWarningModal' ).modal( 'show' );
                    } else {
                        if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                            this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                                this.domain.saveDataDisable = true;
                                if (data.operationUpdated) {
                                    this.updateOperationRevisionForTemplates(data1.gOperation);
                                // let formParams = {
                                //     "operationRecord": this.operationRecord
                                // };
                                // openOperationUpdateForm(this, formParams);
                                }
                            //this.loadElements();
                            });
                        } else {
                            if (data.operationUpdated) {
                                this.updateOperationRevisionForTemplates(data1.gOperation);
                            }
                        }

                        console.log("saved elements");
                    }
                });
            }
        } );
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };

        return this.dataService.saveOperationTimeLapseData(params).then(data => {
            $log.info('routingList: ', data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                return data;
            }
        });
    }

    convertToRouteTemplateFromPlan(plan) {
        if (plan) {
            return {
                ...plan,
                "routeNumber": plan.routeNumberOfRouteCode
            };
        }
        return plan;
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.convertToRouteTemplateFromPlan(this.mdManufacturingPlanDomain.currentSelectedRecord) ],
                    "operationRecord":       operationRecord
                };
                this.dataService.updateRouteCodeTemplateList( params ).then( data =>{
                    if ( data.data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            let formParams = {
                "isFromMfgPlan":   this.isFromMfgPlan,
                "operationRecord": operationRecord
            };
            openOperationUpdateForm(this, formParams);
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified = true;
        }
        let operationTimeLapseDataList = [];
        let attributes = customDataCaptureView.attributes;
        for (let i = 0; i < attributes.length; i++) {
            let operationTimeLapseObj = {
                "gOperationPk":              this.specificInstructionRecord.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             attributes[i].guiElementsPk,
                "operationCodeCollectionPk": attributes[i].operationCodeCollectionPk,
                "stepOrder":                 attributes[i].stepOrder,
                "subStepOrder":              attributes[i].subStepOrder,
                "opCodeRevision":            this.customRecordRev,
                "modulePk":                  this.specificInstructionRecord.snSpecInstructionsPk
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    loadElements () {
        this.originalTimeLapseEvents = [];
        this.customRecordRev = null;
        this.customDataCaptureView = [];
        let params = {
            "moduleFk":   this.specificInstructionRecord.snSpecInstructionsPk,
            "moduleRev":  this.specificInstructionRecord.specInstRev,
            "moduleName": "SNS",
            "screenName": "specificInstructions"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.specificInstructionDetailsService.getAllCustomElements(params).then(data => {
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#operationCustomDataCaptureWarningModal').modal('show');
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
                    }
                    if (data.elements && data.elements.length > 0) {
                        data.elements.forEach( (element, index) => {
                            element.embeddedHtml = true;
                            element.isVisible = true;
                            element.isReadOnly = true;
                            element.updateElement = true;
                            element.isRequired = element.isRequired == 'T' ? true : false;
                            element.id = element.elementId;
                            element.isViewOnlyUser = this.screenIsViewOnly;
                            element.isRequiredCheckboxDisabled = this.screenIsViewOnly;
                            if (element.elementType === 'attachmentbarWithTextarea') {
                                if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                    element.attachmentSettings.isViewOnly |= this.screenIsViewOnly;
                                } else {
                                    element.attachmentSettings = {
                                        "isViewOnly": this.screenIsViewOnly
                                    };
                                }
                            }
                            // if (element.elementType === 'timeLapseEvent') {
                            //     this.prepareTimeLapseEvent(element, false, index);
                            // }
                            //Convert String to JSON object
                            if (element.attributes && element.elementType != 'timeLapseEvent') {
                                let lData = JSON.parse(element.attributes);
                                lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                                lData.tempNumMinValue = angular.copy(lData.numMinValue);
                                lData.numMaxValue = null;
                                lData.numMinValue = null;
                                for (let key in lData) {
                                    element[key] = lData[key];
                                }
                            }
                        });
                        for (var i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].elementType === 'timeLapseEvent') {
                                this.prepareTimeLapseEvent(data.elements[i], false, i);
                            }
                            if (data.elements[i].elementType == "recordAsset") {
                                this.processRecordAssetGroupInfo(data.elements[i]);
                                this.prepareSubElementsForRecordAsset(data.elements[i]);
                            }
                            if (data.elements[i].elementType === 'customDataCalculation') {
                                if (data.elements[i].customGrid) {
                                    this.customDataCalcGridData[data.elements[i].elementId] = data.elements[i].customGrid;
                                } else {
                                    this.customDataCalcGridData[data.elements[i].elementId] = [];
                                }
                            }
                        }
                        data.elements.forEach(item => {
                            this.setAssetRecordSpecData(item);
                            this.setAssetRecordTypeElementLabel(item);
                        });
                        this.customDataCaptureView = data.elements;
                        this.assignUILayoutDataSources(this.customDataCaptureView);
                        this.buildCustomDataElements(false);
                    }
                    this.domain.cancelDataModified(this);
                }
            });
        }
    }

    getFillElements(isAuditTrail) {
        let fillElements = [];
        if (!isAuditTrail) {
            if (document.getElementsByClassName("form-control input-md summernote")[0]) {
                document.getElementsByClassName("form-control input-md summernote")[0].innerHTML = "";
            }
            fillElements = document.getElementsByClassName("customElement");
        } else {
            let auditTrialModalInstructionDiv = document.getElementById("auditTrialDataSegment");
            if (auditTrialModalInstructionDiv) {
                fillElements = auditTrialModalInstructionDiv.getElementsByClassName("customElement");
            }
        }
        return fillElements;
    }

    getDataSegmentHtml(isAuditTrail, fillElementId) {
        let html = "";
        if (isAuditTrail) {
            html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.auditTrailCustomDataCaptureView | filter:{elementId:${fillElementId}}"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            if (isNaN(fillElementId)) {
                html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.auditTrailCustomDataCaptureView | filter:{id:'${fillElementId}'}:true"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            }
        } else {
            html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.customDataCaptureView | filter:{elementId:${fillElementId}}"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="vm.screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            if (isNaN(fillElementId)) {
                html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.customDataCaptureView | filter:{id:'${fillElementId}'}:true"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="vm.screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            }
        }
        return html;
    }

    buildCustomDataElements(isAuditTrail) {
        let self = this;
        let fillElements = this.getFillElements(isAuditTrail);
        for (var n = 0; n < fillElements.length; n++) {
            let elemId = this.getElementIdFromID(fillElements[n].id);
            if (elemId != 0) {
                let html = this.getDataSegmentHtml(isAuditTrail, fillElements[n].id);
                let element = document.getElementById(fillElements[n].id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
            }
            self.domain.cancelDataModified(self);
        }
        this.domain.cancelDataModified(this);
    }

    updateSpecificInstructionGridData () {
        if ( this.specificInstructionRecord.specInstRev > 1 ) {
            if ( this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length > 0 ) {
                let rowIndex = this.domain.specificInstructionGridData.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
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
                let rowIndex = this.domain.currentSpecificInstructionGridResults.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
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
            this.timeout( function () {
                $( "#operationCodeField" ).focus();
            }, 250 );
        }
        if (this.domain.isCreatingNewSpecificInstruction && this.vari[0].PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING == this.warningMessage) {
            this.timeout(function () {
                $("#specificInstructionRouteCodeTextField").focus();
            }, 250);
        }
    }

    addDataSegment() {
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        openDataSegmentFindForm(this, true, findFormParams, this.timeout, true, true);
    }

    openAssetFamilyFindForm () {
        angular.element( '#assetFamilyQuery' ).modal( 'show' );
        openAssetFamilyFindForm(this);
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
        if (rows && rows.length > 0) {
            this.updateAssetValueInGrid(rows[0].toolNum);
        }
    }

    setAssetSegmentPromptInputLabel() {
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            this.assetTypePromtLabel = this.vari[0].ASSET_NUMBER_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            this.assetTypePromtLabel = this.vari[0].ASSET_FAMILY_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE;
        } else {
            this.assetTypeLabel = '';
            this.assetTypePromtHeader = '';
        }
    }

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        angular.element('#assetTypeDataSegmentModal').modal('hide');
        let newElementToAdd = angular.copy(this.assetSegmentRecordToAdd);
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord);
        this.prepareElementToDisplay(newElementToAdd);
        this.timeout(()=> {
            this.createHtml(newElementToAdd);
        }, 100);
    }

    setAssetRecordTypeElementLabel(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let label = "";
            let elementAttributes = JSON.parse(elementToView.attributes);
            if (elementAttributes.assetInputType === "assetNumber") {
                label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', elementToView.assetNumber || elementAttributes.assetNumber || '');
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', elementToView.assetFamily || elementAttributes.assetNumber || '');
            } else {
                label = elementToView.label;
            }
            elementToView.label = label;
        }
    }

    setAssetRecordSpecData(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let spec = '';
            let elementAttributes = JSON.parse(elementToView.attributes);
            let elementSpecData = elementToView.elementSpecData ? JSON.parse(elementToView.elementSpecData) : {};
            if (elementAttributes.assetInputType === "assetNumber") {
                elementToView.assetNumber = elementAttributes.assetNumber || elementToView.elementSpecInputValue || '';
                spec = '-an-' + elementToView.assetNumber;
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                elementToView.assetFamily = elementAttributes.assetFamily || elementToView.elementSpecInputValue || '';
                spec = '-af-' + elementToView.assetFamily;
            }
            if (!isNaN(elementToView.id)) {
                elementToView.id = elementToView.id + spec;
            }
        }
    }

    dataSegmentFindFormGridClickOK(row) {
        if (this.isDuplicateDataSegment(row[0])) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_SPECIFIC_INSTRUCTION"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let self = this;
        this.setFocusAtCursorPosition();
        let newElementToAdd = angular.copy( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.processRecordAssetGroupInfo(newElementToAdd);
            if (this.segmentRecord != "undefined") {
                let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue));
                if (showAssetTypeDataSegmentModal) {
                    this.setAssetSegmentPromptInputLabel();
                    angular.element('#assetTypeDataSegmentModal').modal('show');
                    return;
                }
            }
        }
        if (newElementToAdd.elementType === 'timeLapseEvent') {
            this.prepareTimeLapseEvent(newElementToAdd, true);
        } else {
            this.prepareElementToDisplay(newElementToAdd);
            self.createHtml(newElementToAdd);
        }
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = true;
        elementToView.isVisible = true; //Hide piece level elements from screen. we need to display it in grid instead
        elementToView.canDelete = false;
        elementToView.isDataModified = false;
        elementToView.embeddedHtml = true;
        elementToView.updateElement = true;
        elementToView.isReadOnly = true;
        elementToView.isViewOnlyUser = this.screenIsViewOnly;
        elementToView.isRequiredCheckboxDisabled = this.screenIsViewOnly;
        // if (elementToView.elementType === 'timeControlled') {
        //     elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        // } else if (elementToView.elementType === 'timeLapseEvent') {
        //     elementToView.width = "col-xs-12 col-sm-12 col-md-12";
        // }
        //Convert String to JSON object
        if (elementToView.attributes && elementToView.elementType !== 'timeLapseEvent') {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }

        if (elementToView.elementType === 'recordAsset') {
            this.prepareSubElementsForRecordAsset(elementToView);
        }
        if (elementToView.elementType === 'customDataCalculation') {
            if (elementToView.customGrid) {
                this.customDataCalcGridData[elementToView.elementId] = elementToView.customGrid;
            } else {
                this.customDataCalcGridData[elementToView.elementId] = [];
            }
        }
    }

    createHtml(elementToView) {
        let self = this;
        let allowAdd = true;
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            if (this.getElementIdFromID(fillElements[n].id) != 0 && fillElements[n].id == elementToView.id) {
                let correspondingElemInCustomArray = this.customDataCaptureView.find(elem => elem.elementId == elementToView.id);
                if (correspondingElemInCustomArray) {
                    allowAdd = false;
                } else {
                    let htmlElem = document.getElementById(elementToView.id);
                    htmlElem = angular.element(htmlElem);
                    htmlElem.remove();
                }
            }
        }
        if (allowAdd) {
            let existsInCapture = false;
            this.customDataCaptureView.forEach(element => {
                if (element.id == elementToView.id) {
                    existsInCapture = true;
                }
            });
            if (!existsInCapture) {
                this.customDataCaptureView.push(elementToView);
            }
            let htmlCode = '&nbsp<br><span id="' + elementToView.id + '" class="customElement" contenteditable="false" ng-model="input"></span><br>&nbsp';
            $('#summernote').summernote('pasteHTML', htmlCode);
            this.timeout(() => {
                let html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.customDataCaptureView | filter:{elementId:${elementToView.elementId}}"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="vm.screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
                if (elementToView.elementType === 'recordAsset' && isNaN(elementToView.id)) {
                    html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.customDataCaptureView | filter:{id:'${elementToView.id}'}:true"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="vm.screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
                }
                let element = document.getElementById(elementToView.id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
                self.$scope.$digest();
            }, 500);
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_CUSTOM_ELEMENT_ADDED;
            angular.element( '#specificInstructionDetailsWarningModal' ).modal( 'show' );
        }
    }

    extraElementArguments() {
        let string = `
        <div id="cdc-{{element.id}}" class="equal-margin" ng-if="element.elementType == 'customDataCalculation' && element.updateElement">
            <div class="scheduler-border"  ng-show="true">
                <div class="row margin-btn-rows" ng-show="true">
                    <div class = "col-md-6">
                        <label > {{vm.vari[0].CUSTOM_DATA_CALCULATION}} </label>
                    </div>
                    <div class = "col-md-3">
                        <input type="checkbox" ng-disabled="vm.screenIsViewOnly" ng-model="element.isRequired" />
		                <label>{{vm.vari[0].REQUIRED}}</label>
                    </div>
                    <div class='col-xs-12' >
                        <tipgrid
                            gridcontainer="vm.customDataCalcGridContainer"
                            gridconfig="vm.customDataCalcGridConfig"
                            results="vm.customDataCalcGridData[element.elementId]"
                            lang= "vm.vari[0]"
                            pagescope= "vm">
                        </tipgrid>
                    </div>
                </div>
            </div>
        </div>
        <div id="tle-{{element.id}}" class="equal-margin" ng-if="element.elementType == 'timeLapseEvent' && element.updateElement">
            <div class="scheduler-border"  ng-show="true">
                <div class="row margin-btn-rows" ng-show="true">
                    <div class='col-xs-6 text-left'>
                        <div class="col-sm-4 col-xs-4"><label style="font-size: large;">{{vm.vari[0].TIME_LAPSE_EVENT}}</label></div>
                        <div class="col-sm-8 col-xs-8"><input type="text" class="form-control" ng-model="element.label" readonly/></div>
                    </div>
                    <div class='col-xs-12 margin-btn-rows'>
                        <tipgrid
                            gridcontainer= "element.timeLapseEventListGridConainer" 
                            gridconfig= "element.timeLapseEventListGridConfig" 
                            results= "element.attributes" 
                            gridcanedit= "true"
                            stategenericname= "element.timeLapseEventListGenericName"
                            lang= "vm.vari[0]"
                            savestate= "vm.saveGridConfigOkClick"
                            deletestate= "vm.onGridConfigDeleteClick"
                            pagescope= "vm">
                        </tipgrid>
                    </div>
                </div>
            </div>
        </div>`;
        return string;
    }

    initializeCustomVariable() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            }
        ];
        this.customDataCalcGridData = {};
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'false'
        };

        gridConfig['filterRow'] = {
            "visible": false
        };

        gridConfig['groupPanel'] = {
            "visible": false
        };

        gridConfig.sorting = {
            "mode": "none"
        };

        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig['selection'] = { "mode": 'single' };

        gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {

        };

        gridConfig['onRowUpdated'] = (e) => {

        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents.find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
            if (this.customDataCaptureView[i].guiElementsPk === timeLapseDataSegmentPK) {
                this.customDataCaptureView[i].attributes = angular.copy(originalTimeLapseDataSegment.attributes);
                this.customDataCaptureView[i].isDataModified = false;
            }
        }

        var isModified = false;
        this.originalTimeLapseEvents.forEach(event => {
            for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
                if (this.customDataCaptureView[i].guiElementsPk === event.guiElementsPk && this.customDataCaptureView[i].isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified = isModified || this.isDataModified;
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA,
                "minWidth":  300
            }
        ];
        return columns;
    }

    getDataSegments(gUiElementsPkList) {
        if (gUiElementsPkList && gUiElementsPkList.length > 0) {
            let params = {
                "businessUnit":        this.userData.businessUnit,
                "customElementPkList": gUiElementsPkList
            };

            return this.dataService.getCustomElementsByPkList(params).then(data =>{
                let dataSegmentListGridData = [];
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#specificInstructionDetailsWarningModal').modal('show');
                } else {
                    dataSegmentListGridData = data.data.elements;
                }
                return dataSegmentListGridData;
            });
        } else {
            return Promise.resolve([]);
        }
    }

    getOperationCodes() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": this.specificInstructionRecord.operationCode
        };

        // get plan related op codes
        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return this.dataService.getSpecInstOperationInfo(params).then(data => {
            $log.info('routingList: ', data);
            let temp = [];
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#specificInstructionDetailsWarningModal').modal('show');
            } else {
                temp = data.data.routingOpList.map(item => {
                    item.operationCodeCollectionPk = item.goperationPk;
                    delete item.goperationPk;
                    return item;
                });
                if (data.data.specInstOperation) {
                    this.currentInstOperation = data.data.specInstOperation;
                } else {
                    this.currentInstOperation = null;
                }
            }
            return temp;
        });
    }

    prepareTimeLapseEvent (timeLapseEvent, isNew, index) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments = [];
        this.timeLapseEventListData = [];
        this.operationCodes = [];

        let gUiElementsPkList = [];
        if (timeLapseEvent.attributes && timeLapseEvent.attributes.length > 0) {
            gUiElementsPkList = timeLapseEvent.attributes.map(element => element.elementsPk);
        }

        this.getDataSegments(gUiElementsPkList).then( data => {
            //find segments by matching element Id
            for (var i = 0; i < timeLapseEvent.attributes.length; i++) {
                let element = timeLapseEvent.attributes[i];
                let segment = data.find(x => x.guiElementsPk === element.elementsPk);
                if ( segment ) {
                    segment = angular.copy(segment);
                    if ( element.warnMinutes )
                        segment.warnMinutes = element.warnMinutes;
                    if ( element.warnPriorToFailure )
                        segment.warnPriorToFailure = element.warnPriorToFailure;
                    if ( element.minDuration )
                        segment.minDuration = element.minDuration;
                    if ( element.maxDuration )
                        segment.maxDuration = element.maxDuration;

                    segment.stepOrder = null;
                    segment.subStepOrder = null;
                    segment.operationCodeEvaluated = null;
                    segment.operationCodeCollectionPk = i > 0 ? this.specificInstructionRecord.goperationPk : null;
                    segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                    dataSegments.push(segment);
                }
            }

            if (dataSegments.length) {
                this.getOperationCodes().then( data => {
                    this.operationCodeCollections = data;

                    if (this.currentInstOperation) {
                        this.specificInstructionRecord.goperationPk = this.currentInstOperation.goperationPk;
                    }

                    if (dataSegments.length > 1) {
                        //TWJ-3121: Last time lapse row should have the current operation code
                        dataSegments[dataSegments.length - 1].operationCodeCollectionPk = this.specificInstructionRecord.goperationPk;
                    }

                    timeLapseEvent.attributes = dataSegments;
                    timeLapseEvent.id = timeLapseEvent.elementId;

                    if ( isNew ) {
                        //clear custom data capture view if there is any junk data for same element id
                        let existingSameTimeLapseElment = this.customDataCaptureView && this.customDataCaptureView.length > 0
                            ? this.customDataCaptureView.find(elem => elem.id == timeLapseEvent.id) : null;
                        if (existingSameTimeLapseElment) {
                            let idx = this.customDataCaptureView.indexOf(existingSameTimeLapseElment);
                            this.customDataCaptureView.splice(idx, 1, timeLapseEvent);
                        }

                        this.prepareElementToDisplay( timeLapseEvent );
                        this.createHtml(timeLapseEvent);
                        this.isDataModified = true;
                        //this.customDataCaptureView.push( timeLapseEvent );
                        this.prepareTimeLapseGridConfig(timeLapseEvent);
                    } else {
                        this.getOperationTimeLapseData(this.specificInstructionRecord.goperationPk, timeLapseEvent.guiElementsPk, this.specificInstructionRecord.snSpecInstructionsPk).then(data=>{
                            let attributes = timeLapseEvent.attributes;

                            data.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);

                            for (let i = 0; i < attributes.length; i++) {
                                let segment = data.find(x => x.dataSegmentPk === attributes[i].guiElementsPk && (this.isNullOrEmpty(x.modulePk) || x.modulePk == this.specificInstructionRecord.snSpecInstructionsPk));
                                if (segment) {
                                    attributes[i].stepOrder = segment.stepOrder;
                                    attributes[i].subStepOrder = segment.subStepOrder;
                                    attributes[i].operationCodeCollectionPk = segment.operationCodeCollectionPk;

                                    if ( i > 0 ) {
                                        attributes[i].operationCodeEvaluated = attributes[0].operationCodeCollectionPk;
                                    }
                                }
                            }

                            for ( let i = 0; i < this.customDataCaptureView.length ;i++) {
                                if (this.customDataCaptureView[i].guiElementsPk == timeLapseEvent.guiElementsPk) {
                                    this.customDataCaptureView[i] = timeLapseEvent;
                                    break;
                                }
                            }
                            this.prepareTimeLapseGridConfig(timeLapseEvent);
                        });
                    }
                });
            }
        });
    }

    getOperationTimeLapseData(gOperationPk, gUiElementPk, specInstPk) {
        let params = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "modulePk":     specInstPk,
            "businessUnit": this.userData.businessUnit
        };

        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            //To update time lapse rows' operation code collection pk with cloned operations' pk
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return this.dataService.getOperationTimeLapseData(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                return data.data.timeLapseEventData;
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        this.originalTimeLapseEvents.push( angular.copy(timeLapseEvent) );
        timeLapseEvent.timeLapseEventListGridConainer = this.enums.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = this.enums.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.specificInstructionDetailsService.getTimeLapseEventListColumns(this.vari[0], this.screenIsViewOnly);
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': '!vm.screenIsViewOnly',
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.allowColumnReordering = false;

        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            $.each(columns, function (index, col) {
                if (col.dataField === 'operationCodeCollectionPk') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                } else if (col.dataField === 'operationCodeEvaluated') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "operationCodeCollectionPk") {
                if (e.row.data.elementType == 'timeLapseEvent') {
                    e.editorOptions.readOnly = true;
                } else if (e.row.data.elementType === "datetime") {
                    var valueChangedSuper = e.editorOptions.onValueChanged;
                    e.editorOptions.onValueChanged = (args) => {
                        selectedRow.attributes.forEach(element => {
                            if (element.elementType === 'timeLapseEvent') {
                                element.operationCodeEvaluated = args.value;
                            }
                        });
                        valueChangedSuper(args);
                        $('#summernote').summernote('insertText', '');
                    };
                }
            }
            // if (e.parentType === "dataRow" && (e.dataField === "subStepOrder" || e.dataField === "stepOrder")) {
            //     if (e.row.data.elementType == 'timeLapseEvent') {
            //         if (e.dataField === "subStepOrder") {
            //             e.editorOptions.onValueChanged = (args) => {
            //                 e.row.data.subStepOrder = args.value;
            //                 $('summernote').summernote('insertText', 'aaa');
            //             };
            //         }
            //         if (e.dataField === "stepOrder") {
            //             e.editorOptions.onValueChanged = (args) => {
            //                 e.row.data.stepOrder = args.value;
            //                 $('summernote').summernote('insertText', 'aaa');
            //             };
            //         }
            //     }
            // }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && e.column.dataField == 'label' && e.data.elementType == 'timeLapseEvent') {
                e.cellElement.addClass('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                e.cellElement.html(fieldHtml);
            }
        };

        gridConfig.onRowUpdating = e => {
            console.log(e);
            selectedRow.isDataModified = true;
            this.isDataModified = true;
        };

        gridConfig['height'] = 180;
        return gridConfig;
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
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getRecordAssetGroupsGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'groupName',
                "allowEditing": false,
                "caption":      lang.GROUP_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'groupNo',
                "allowEditing": false,
                "caption":      lang.GROUP
            },
            {

                "alignment":    'center',
                "dataField":    'assetValue',
                "allowEditing": !this.screenIsViewOnly,
                "caption":      lang.ASSET_NUMBER_TO_CAPTURE
            },
            {
                "alignment":          'center',
                "dataField":          'isRequired',
                "dataType":           "boolean",
                "allowEditing":       false,
                "caption":            lang.REQUIRED,
                "calculateCellValue": function (data) {
                    let cellvalue = data.isRequired == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            }
        ];
        return columns;
    }

    getRecordAssetGroupsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': '!vm.screenIsViewOnly'
        };
        gridConfig['editing'] =  { "mode": 'cell' };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'assetValue') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assetValue) {
                            container.append(`${options.data.assetValue} `);
                        } else {
                            container.append(` `);
                        }
                        if (!self.screenIsViewOnly) {
                            if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindForm()"></i>`)(self.$scope));
                            } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetFamilyFindForm()"></i>`)(self.$scope));
                            }
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.assetValue,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value : '');
                                }
                            });
                        if (!self.screenIsViewOnly) {
                            if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindForm()">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.$scope));
                            } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetFamilyFindForm()">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.$scope));
                            }
                        }
                    };
                }
            });
        };

        gridConfig.onCellClick = (e) => {
            if (e.rowIndex != null) {
                this.selectedRecordAssetRowIndex = e.rowIndex;
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.rowIndex != null) {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if (e.newData.assetValue) {
                this.validateAssetValue(e.newData.assetValue);
            }
        };

        gridConfig['height'] = 250;

        return gridConfig;
    }

    validateAssetValue(assetValue) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        this.dataService.validateAssetNumberOrFamily(params).then(result => result.data).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[this.selectedRecordAssetRowIndex].assetValue = "";
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd = newElementToAdd;
        this.segmentRecord = JSON.parse(newElementToAdd.attributes);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
        this.domain.recordAssetGroupsGridData = this.segmentRecord.recordAssetGroupsGrid ? this.segmentRecord.recordAssetGroupsGrid : [];
    }

    prepareSubElementsForRecordAsset(elementToView) {
        let subElements = [];
        if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
            let groupNames = [];
            let groupsToShow = [];
            this.domain.recordAssetGroupsGridData.forEach(record => {
                if (!groupNames.includes(record.groupName)) {
                    groupNames.push(record.groupName);
                    groupsToShow.push(record);
                }
            });
            for (let i = 0; i < groupsToShow.length; i++) {
                let elem = angular.copy(elementToView);
                elem.required = groupsToShow[i].isRequired == 'T';
                elem.drawRedBorder = elem.required;
                let label;
                if (this.segmentRecord.assetInputType == 'assetNumber') {
                    label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                    label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                }
                elem.label = label.replace('%1%', groupsToShow[i].groupName ? groupsToShow[i].groupName : '');
                elem.id = elementToView.id + '-' + i;
                subElements.push(elem);
            }
        } else if (this.segmentRecord.assetInputType == 'undefined') {
            let elem = angular.copy(elementToView);
            elem.required = this.segmentRecord.required == 'T';
            subElements.push(elem);
        }
        elementToView.subElements = subElements;
    }

    isDuplicateDataSegment(selectedElement) {
        let duplicateElement = this.customDataCaptureView.find(elem => elem.elementId == selectedElement.elementId);
        if (duplicateElement) {
            //If the added segment being cleared by backspace instead of clicking the x button at the top
            //then the segment will be removed from spec inst text but will still be in the data capture array
            //therefore checking only in the array will not be enough, need to double check in spec inst text also
            let elemIdStr = '<span id="' + duplicateElement.elementId + '"';
            if (!this.specificInstructionRecord.specificInstruction.includes(elemIdStr)) {
                this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(duplicateElement), 1);
                duplicateElement = null;
            }
        }
        return duplicateElement;
    }

    updateAssetValueInGrid(value) {
        let datagrid = getGridInstance(this.recordAssetGroupsGridContainer);
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        let actualIndex = this.domain.recordAssetGroupsGridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            this.domain.recordAssetGroupsGridData[actualIndex].assetValue = value;
            datagrid.selectRowsByIndexes(this.selectedRecordAssetRowIndex);
        }
    }

    deleteElement ( element ) {
        this.messageDialogBoxService.show(this.getVariMessage("CONFIRM_CUSTOM_ELEMENT_DELETE"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let toBeDeletedElems = this.customDataCaptureView.filter(elem => elem.elementId === element.elementId);
                    toBeDeletedElems.forEach(elem => {
                        this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(elem), 1);
                        let htmlElem = document.getElementById(elem.id);
                        htmlElem = angular.element(htmlElem);
                        htmlElem.remove();
                    });
                    let tempTimeLapseEvents = this.originalTimeLapseEvents.filter(x => x.elementId === element.elementId);
                    tempTimeLapseEvents.forEach(tempTimeLapseEvent => {
                        this.originalTimeLapseEvents.splice( this.originalTimeLapseEvents.indexOf(tempTimeLapseEvent), 1 );
                    });
                    this.domain.dataModified();
                }
            });
    }

    setFocusAtCursorPosition() {
        $('#summernote').summernote('editor.saveRange');
        $('#summernote').summernote('editor.restoreRange');
        $('#summernote').summernote('editor.focus');
    }

    enableSummerNoteFullScreenButton() {
        $('.btn-fullscreen').attr('disabled', false);
        $('.btn-fullscreen').removeClass('disabled');
    }
}

export default SpecificInstructionDetailsController;
