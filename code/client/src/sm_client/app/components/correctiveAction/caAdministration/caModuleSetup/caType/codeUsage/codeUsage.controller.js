// LINT_TAG 4C7F7D28FD70804B900E2C43FC5C13EAA284526A29A3A80DCF1A0B1ABEF98FBA
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
// import GridController from '../../../../../grid/grid.controller';
import GridController, { gridDoubleClick } from '../../../../../grid/grid.controller';
import { openProcessCodeFindForm } from '../../../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class CodeUsageController extends CaTypeController {
    constructor(codeUsageService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("codeUsage", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.codeUsageService = codeUsageService;
        this.parentScope = $scope.$parent.$parent;
        this.standardTextGridContainer = 'standardTextGridContainer';
        let self = this;
        this.scope.$on('CA_TYPE_RECORD_CHANGED', function(event, arg) {
            self.loadProcessCodeDescription.call(self);
        });
        this.loadProcessCodeDescription();

        this.caStdLineStandardTextRecordNumber = 0;
        this.initAttachmentBars();

        this.disStdTextElement = {
            "id":         "tadisstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };
    }

    loadProcessCodeDescription() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.forceProcessDis && !this.domain.currentSelectedRecord.forceProcessDiscription) {
            let params = {
                "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
                "useCaToProcess": 'F'
            };

            this.dataService.getCaProcessCodeListForCodeUsage(params).then(data =>{
                if (data.data.message) {
                    let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.processCodeList != null && data.data.processCodeList.length > 0) {
                        let processCode = data.data.processCodeList.find(item => item.processCode == this.domain.currentSelectedRecord.forceProcessDis);
                        if (processCode) {
                            this.domain.currentSelectedRecord.forceProcessDiscription = processCode.processDesc;
                        }
                    }
                }
            });
        }
    }

    initAttachmentBars() {
        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.standardTextAttachSettings );
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let userData = this.userData;
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
    }

    openProcessCodeFindForm() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(selectedRows) {
        angular.element('#processCodeQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].processCode) {
            this.domain.currentSelectedRecord.forceProcessDis = selectedRows[0].processCode;
            this.domain.currentSelectedRecord.forceProcessDiscription = selectedRows[0].processDesc;
            this.dataModified();
        }
    }

    showStandardText(dataField) {
        this.fieldShowingStandardText = dataField;
        this.standardTextGridConfig = this.getStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.domain.currentSelectedRecord.type,
            "useCaToStdText": this.domain.currentSelectedRecord.useCaToStdText
        };

        this.dataService.getStandardText(params)
            .then( data => {
                data = data.data;
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardTextGridData = data.standardTexts;
                    this.caStdLineStandardTextRecordNumber = this.standardTextGridData
                        ? this.standardTextGridData.length
                        : 0;
                    let params1 = {
                        "standardText": {
                            "appliesToCaDiscrepancy": 'T',
                            "businessUnit":           this.userData.businessUnit,
                            "RStatus":                'A'
                        },
                        "businessUnit": this.userData.businessUnit,
                        "rStatus":      'A'
                    };

                    this.dataService.getStandardTextList(params1).then(data1 => {
                        data1 = data1.data;
                        if ( data1.message ) {
                            this.$state.go( 'error', { "data": data1.message } );
                        } else {
                            for (let standardText of data1.standardTextList) {
                                if (standardText.appliesToCaDiscrepancy == 'T') {
                                    //Avoid duplicate insertions into the array
                                    if (!this.standardTextGridData.some(e => (
                                        e.messagenum === standardText.shortDesc &&
                                            e.businessUnit === standardText.businessUnit))) {
                                        this.standardTextGridData.push({
                                            "moduleType":             "G",
                                            "messagenum":             standardText.shortDesc,
                                            "standMessMtsn":          standardText.standardTextMtsn,
                                            "attachmentGrp":          standardText.attachmentGrp,
                                            "attachmentGrpTemmplate": standardText.attachmentGrpTemplate,
                                            "businessUnit":           standardText.businessUnit
                                        });
                                    }
                                }
                            }
                        }
                    });
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    getStandardTextGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getStandardTextGridColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.standardTextRowData = keys[0];
                this.currentRowIndex = 0;
                this.getStandardTextMemo( keys[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( angular.isObject( e ) && angular.isObject( e.selectedRowsData[0] ) ) {
                this.getStandardTextMemo( e.selectedRowsData[0] );
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.standardTextRowData = e.data;
                this.currentRowIndex = e.rowIndex;
                if (gridDoubleClick(e)) {
                    setTimeout(() => {
                        this.standardTextGridClickOK();
                    }, 0);
                }
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    standardTextGridClickOK() {
        if (this.standardTextGridData.length > 0 && this.fieldShowingStandardText) {
            if (this.isDataFieldInCaExt(this.fieldShowingStandardText)) {
                this.domain.currentSelectedRecord.caTypeExt[this.fieldShowingStandardText] = this.standardTextRowData.messagenum;
                let tableFieldName = this.getStandardTextTableFieldName(this.fieldShowingStandardText);
                let tableName = this.getStandardTextTableName();
                this.domain.currentSelectedRecord.caTypeExt[tableFieldName] = tableName;
                this.dataModified();
            }
        }
    }

    isDataFieldInCaExt(dataField) {
        return dataField == 'discrepancyDesc' || dataField == 'followUpDesc';
    }

    getStandardTextTableFieldName(dataField) {
        return dataField + 'Table';
    }

    getStandardTextTableName() {
        let tableName = '';

        if (this.isFromCaStdLines()) {
            tableName = 'CaStdLines';
        } else {
            tableName = 'GStandardText';
        }
        return tableName;
    }

    isFromCaStdLines() {
        return this.currentRowIndex < this.caStdLineStandardTextRecordNumber;
    }

    getStandardTextMemo( selectedRowData ) {
        $log.info( 'getStandardTextMemo()', angular.toJson( selectedRowData ) );
        let standardTextMemoReqDto = {
            "moduleType":   selectedRowData.moduleType || "CA",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standMessMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            this.dataService.getMemoText( standardTextMemoReqDto )
                .then( data => {
                    data = data.data;
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    getEditorConfigContent() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardTextModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    validateStandardTextOnBlur(dataField) {
        let messagenum = this.domain.currentSelectedRecord.caTypeExt[dataField];
        if (!this.isNullOrEmpty(messagenum)) {
            this.shouldCheckNextTable = true;
            this.validateStandardTextFromGStandardText(messagenum).then(()=>{
                if (this.shouldCheckNextTable) {
                    this.validateStandardTextFromCaStdLines(messagenum);
                }
            });
        }
    }

    validateStandardTextFromGStandardText(messagenum) {
        let params = {
            "standardText": {
                "appliesToCaDiscrepancy": 'T',
                "businessUnit":           this.userData.businessUnit,
                "RStatus":                'A',
                "shortDesc":              messagenum
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };

        return this.dataService.getStandardTextList(params)
            .then( data => {
                data = data.data;
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    let gStandardTextList = data.standardTextList;
                    if (gStandardTextList && gStandardTextList.length > 0) {
                        this.shouldCheckNextTable = false;
                    }
                }
            });
    }

    validateStandardTextFromCaStdLines(messagenum) {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.domain.currentSelectedRecord.type,
            "useCaToStdText": this.domain.currentSelectedRecord.useCaToStdText,
            "messagenum":     messagenum
        };

        return this.dataService.getStandardText(params)
            .then( data => {
                data = data.data;
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    let caStdLinesStandTextList = data.standardTexts;
                    if (!caStdLinesStandTextList || caStdLinesStandTextList.length == 0) {
                        let warningMessage = this.vari[0].INVALID_STANDARD_TEXT_DESCRIPTION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.shouldCheckNextTable = false;
                    }
                }
            });
    }

    getStandardTextGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "dataType":  'string',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default CodeUsageController;