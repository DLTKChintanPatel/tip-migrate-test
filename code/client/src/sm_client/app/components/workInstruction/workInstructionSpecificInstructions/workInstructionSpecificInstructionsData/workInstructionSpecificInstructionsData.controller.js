// LINT_TAG 31CD07A3F811477809DD5F80CA2DAF50318EE52B2F58831CAB95CA631B11EF81
'use strict';
import WorkInstructionSpecificInstructionsController from '../workInstructionSpecificInstructions.controller';
import GridController from '../../../grid/grid.controller';
import {  gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import $log from 'hlog';

class WorkInstructionSpecificInstructionsDataController extends WorkInstructionSpecificInstructionsController {
    constructor ( dataService, workinstructiondomain, workInstructionSpecificInstructionsDataservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionSpecificInstructionsDataservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.visibleAttachSettings = {
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0,
            "viewingDoc":          false
        };

        this.specificAttachSettings = {
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0,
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
            "viewingDoc":          false,
            "insertFileOnly":      true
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

        this.setupAttachBars(this.visibleAttachSettings);
        this.setupAttachBars(this.specificAttachSettings);
        this.setupAttachBars(this.auditTrailVisibleAttachmentSettings);
        this.setupAttachBars(this.specificInstructionAuditTrailAttachmentSettings);

        var self = this;
        $scope.$on('SPECIFIC_INSTRUCTION_CHANGED', function(event, arg) {
            self.setSpecificInstructionData();
            self.visibleAttachSettings.isViewOnly = !self.canEditOrDeleteSpecificInstruction();
            self.specificAttachSettings.isViewOnly = !self.canEditOrDeleteSpecificInstruction();
            // if(self.domain.workInstructions.specificInstructions && (self.domain.workInstructions.specificInstructions.partNumber == null || self.domain.workInstructions.specificInstructions.partNumber == "N/A")){
            //     self.warningMessage = self.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
            //     angular.element('#generalWorkInstructionDataWarningModal').modal('show');
            // }
        });

        $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
            if (self.domain.workInstructions.recordEdited == true) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalWorkInstructionDataWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.scope.$parent.vm.scope.$parent.vm.opStepListGridData = self.domain.workInstructions.opListGridData;
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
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
        $("#workInstructionSpecificInstructions").addClass("active");
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateSpecificInstructionText();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.domain.workInstructions.specificInstructionsHeaderText',
            "disabled": '!vm.canEditOrDeleteSpecificInstruction()'
        };
        return editorConfig;
    }

    updateSpecificInstructionText () {
        this.editRecord();
    }

    editRecord() {
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;
    }

    setSpecificInstructionData() {
        this.visibleAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";
        this.visibleAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0;

        this.specificAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";
        this.specificAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0;
    }

    savespecificAttachments(group) {
        this.specificAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrp = group;
        this.domain.workInstructions.recordEdited = true;
    }

    saveVisibleAttachments(group) {
        this.visibleAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable = group;
        this.domain.workInstructions.recordEdited = true;
    }

    openAuditTrailModal () {
        if (this.domain.workInstructions.specificInstructions.specInstSn && this.domain.workInstructions.specificInstructions.specInstSn > 0 ) {
            let self = this;
            this.specificInstructionAuditTrailListGridContainer = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER;
            this.specificInstructionAuditTrailListGenericName = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME;
            this.specificInstructionAuditTrailListGridData = [];
            this.specificInstructionAuditTrailListGridCanEdit = false;
            this.specificInstructionAuditTrailSelectedRecord = {};
            this.currentSpecificInstructionAuditTrailGridResults = [];
            this.qyeryButton = false;
            this.auditTrailFirstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.specificInstructionAuditTrailListGridData,
                "paginate": false
            });

            angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
            let params = {
                "businessUnit":       this.domain.workInstructions.specificInstructions.businessUnit,
                "specInstSn":         this.domain.workInstructions.specificInstructions.specInstSn,
                "includeAllRevision": true
            };
            this.dataService.getSpecificInstructionQueryResult( params ).then( data =>{
                if ( data.data.message ) {
                    self.warningMessage = data.data.message;
                    angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
                } else {
                    self.specificInstructionAuditTrailListGridConfig = self.listAuditTrailGetGridConfig( self );
                    if ( data.data.specificInstructionList ) {
                        self.specificInstructionAuditTrailListGridData = data.data.specificInstructionList;
                    } else {
                        self.specificInstructionAuditTrailListGridData = [];
                    }
                }
            } );
        }
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getAuditTrailListGridColumns( self.vari[0] );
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

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.specificInstructionAuditTrailListGridContainer);

            if (self.specificInstructionAuditTrailListGridData.length > 0) {
                let filter =  dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null ||  angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.specificInstructionAuditTrailRowData) {
                        this.specificInstructionAuditTrailSelectedRecord = self.specificInstructionAuditTrailRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentSpecificInstructionAuditTrailGridResults = self.mapSource.store()._array;
                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.currentSpecificInstructionAuditTrailGridResults = items;
                            if (!self.auditTrailFirstLoad) {
                                self.currentRecordIndex = 0;
                                self.specificInstructionAuditTrailSelectedRecord = self.currentSpecificInstructionAuditTrailGridResults[self.currentRecordIndex];
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.specificInstructionAuditTrailSelectedRecord = e.data;
            this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf(e.data);
            this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
            this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
            this.loadSpecificInstrucionForAuditTrail();
        };

        return gridConfig;
    }

    loadSpecificInstrucionForAuditTrail () {
        if (this.specificInstructionAuditTrailSelectedRecord) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.dataService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.data.text;
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.specificInstruction = '';
            }
        }
    }

    changeAuditTrailSelectedRow() {
        let dataGrid = getGridInstance(this.specificInstructionAuditTrailListGridContainer);
        dataGrid.selectRows(this.specificInstructionAuditTrailSelectedRecord, false);
    }

    getAuditTrailListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }
}

export default WorkInstructionSpecificInstructionsDataController;
