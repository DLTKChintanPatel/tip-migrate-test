// LINT_TAG A8B4A5F95BAAB2E2723189EBFBCDE6DE0ED9392D334D470EBC8EB48E42011CFF
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { registerEventToFocusBackModalOnceFrontModalHide } from '../../components.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var lookupParams = {};
var singleSelect = false;
var embeddedHtml = false;
var self = {};

class DataSegmentFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService, datasegmentservice, $timeout) {
        this.name = 'dataSegmentFindForm';
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.$state = $state;
        this.dataSegmentService = datasegmentservice;
        this.dataSegmentListGridContainer = 'dataSegmentListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findformscope = $scope;
        this.setup();
        $scope.checkBoxToggled = this.checkBoxToggle;
    }

    checkBoxToggle (e) {
        $log.info(e);
        if (e.value == undefined || !e.event) {
            /**
             * Return - in this case, else we get into a loop
             *  and go out of stack.
             */
            return;
        }
        if (e.previousValue) {
            /** Handles the case when the previous value is true */
            $("#" + e.element.context.id).dxCheckBox({
                "value": false
            });
        } else {
            if (e.previousValue === false) {
                /** Handles the case when the previous value is defined and is false */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": undefined
                });
            } else {
                /** Handles the case when the previous value is undefined */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": true
                });
            }
        }
    }

    setup(fromEngr) {
        $('#dataSegmentQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dataSegmentQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dataSegmentQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dataSegmentQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.dataSegmentListGridData = [];
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0], fromEngr);
        this.dataCaptureLevel = "";
        this.findForm = {};
        this.appliesToOperation = true;
        self = this;
        if (embeddedHtml) {
            this.dataCaptureLevel = "O";
            this.fromEmbeded = true;
        } else {
            this.fromEmbeded = false;
        }
        this.setDefaultValues();
        setTimeout( () => {
            //Without this default value does not reflect on modal
            this.findformscope.$apply();
        });
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDataSegment() {
        let self = this;
        angular.element('#fdatasegmentResult').trigger('click');
        var elementType = self.segmentType ? self.segmentType.id : "";
        // reset elementType
        if (elementType == "datetimewithstamp") {
            elementType = 'datetime';
        }
        self.dataSegmentListGridData = [];
        let params = {
            "label":                    self.segmentName,
            "elementType":              elementType,
            "businessUnit":             self.userData.businessUnit,
            "appliesToOperation":       self.appliesToOperation == true ? "T" : (self.appliesToOperation == false ? 'F' : self.appliesToOperation),
            "appliesToAM":              self.appliesToAM == true ? "T" : (self.appliesToAM == false ? 'F' : self.appliesToAM),
            "appliesToDM":              self.appliesToDM == true ? "T" : (self.appliesToDM == false ? 'F' : self.appliesToDM),
            "appliesToGT":              self.appliesToGT == true ? "T" : (self.appliesToGT == false ? 'F' : self.appliesToGT),
            "appliesToSN":              self.appliesToSN == true ? "T" : (self.appliesToSN == false ? 'F' : self.appliesToSN),
            "appliesToCA":              self.appliesToCA == true ? "T" : (self.appliesToCA == false ? 'F' : self.appliesToCA),
            "appliesToNC":              self.appliesToNC == true ? "T" : (self.appliesToNC == false ? 'F' : self.appliesToNC),
            "appliesToRI":              self.appliesToRI == true ? "T" : (self.appliesToRI == false ? 'F' : self.appliesToRI),
            "appliesToIP":              self.appliesToIP == true ? "T" : (self.appliesToIP == false ? 'F' : self.appliesToIP),
            "appliesToCH":              self.appliesToCH == true ? "T" : (self.appliesToCH == false ? 'F' : self.appliesToCH),
            "appliesToSR":              self.appliesToSR == true ? "T" : (self.appliesToSR == false ? 'F' : self.appliesToSR),
            "appliesToAPQ":             self.appliesToAPQ == true ? "T" : (self.appliesToAPQ == false ? 'F' : self.appliesToAPQ),
            "appliesToRSK":             self.appliesToRSK == true ? "T" : (self.appliesToRSK == false ? 'F' : self.appliesToRSK),
            "appliesToFME":             self.appliesToFME == true ? "T" : (self.appliesToFME == false ? 'F' : self.appliesToFME),
            "appliesToCM":              self.appliesToCM == true ? "T" : (self.appliesToCM == false ? 'F' : self.appliesToCM),
            "appliesToFleetManagement": self.appliesToFleetManagement == true ? "T" : (self.appliesToFleetManagement == false ? 'F' : self.appliesToFleetManagement),
            "forEventType":             self.forEventType,
            "forEventBusinessUnit":     self.forEventBusinessUnit,
            "dataCaptureLevel":         self.dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "machineCapable":           null // self.isFromSpecificInstruction ? "F" : null
        };
        self.dataService.findCustomElement(params).then(data =>{
            if (data.data.message) {
                self.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                self.dataSegmentListGridConfig = self.getDataSegmentListGridConfig();
                self.dataSegmentService.updateElementType(data.data.customElements);
                // if (embeddedHtml) {
                //     self.dataSegmentListGridData = [];
                //     //temp only allow following fields to be added into embedded html - will be removed in the future
                //     let allowList = [ "input", "checkbox", "date", "datetime", "number", "datetimewithstamp", "textarea", "attachmentbarWithTextarea", "dropdown", "timeControlled", "radiogroup", "recordAsset" ];
                //     for (var i = 0; i < data.data.customElements.length; i++) {
                //         if (allowList.includes(data.data.customElements[i].elementType)) {
                //             self.dataSegmentListGridData.push(data.data.customElements[i]);
                //         }
                //     }
                // } else {
                self.dataSegmentListGridData = data.data.customElements;
                // }
            }
        });
    }

    getDataSegmentListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDataSegmentListGridColumns(this.vari[0], );
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.dataSegmentListGridContainer);
            if ( singleSelect ) {
                dataGrid.option( 'selection.mode', 'single' );
            } else {
                dataGrid.option( 'selection.mode', 'multiple' );
            }
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dataSegmentRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.dataSegmentRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.$timeout(() => {
                        this.dataSegmentGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSegmentTypeList(lang) {
        let levelTypes = [
            { "type": 'O', "name": lang.OPERATION },
            { "type": 'P', "name": lang.PIECE }
        ];
        return levelTypes;
    }

    // addNewDataSegment() {
    //     angular.element('#dataSegmentQuery').modal('hide');
    //     this.$state.go('app.datasegment.datasegmentdetail', { "redirectToState": this.$state.current.name });
    // }

    getDataSegmentListGridColumns(lang, segmentTypeList) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'elementType',
                "caption":      lang.SEGMENT_TYPE,
                "cellTemplate": function (container, options) {
                    let segmentType = self.segmentTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = options.data.elementType ? segmentType.name : "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'dataCaptureLevel',
                "caption":      lang.DATA_CAPTURE_LEVEL,
                "cellTemplate": function (container, options) {
                    let segmentType = self.getSegmentTypeList(lang).find( x => x.type === options.data.dataCaptureLevel );
                    container[0].innerText = segmentType ? segmentType.name : options.data.dataCaptureLevel;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToOperation',
                "caption":            lang.APPLIES_TO_OPERATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToOperation == 'T' || data.appliesToOperation == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNC',
                "caption":            lang.APPLIES_TO_NC_NAME,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNC == 'T' || data.appliesToNC == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRI',
                "caption":            lang.APPLIES_TO_RI,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRI == 'T' || data.appliesToRI == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIP',
                "caption":            lang.APPLIES_TO_IP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIP == 'T' || data.appliesToIP == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCH',
                "caption":            lang.APPLIES_TO_CH,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCH == 'T' || data.appliesToCH == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAM',
                "caption":            lang.APPLIES_TO_AM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAM == 'T' || data.appliesToAM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDM',
                "caption":            lang.APPLIES_TO_DM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDM == 'T' || data.appliesToDM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGT',
                "caption":            lang.APPLIES_TO_GT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToGT == 'T' || data.appliesToGT == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCA',
                "caption":            lang.APPLIES_TO_CA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCA == 'T' || data.appliesToCA == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSR',
                "caption":            lang.APPLIES_TO_SR,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSR == 'T' || data.appliesToSR == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAPQ',
                "caption":            lang.APPLIES_TO_APQ,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAPQ == 'T' || data.appliesToAPQ == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRSK',
                "caption":            lang.APPLIES_TO_RSK,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRSK == 'T' || data.appliesToRSK == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFME',
                "caption":            lang.APPLIES_TO_FME,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFME == 'T' || data.appliesToFME == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFleetManagement',
                "caption":            lang.APPLIES_TO_FLEET_MANAGEMENT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFleetManagement == 'T' || data.appliesToFleetManagement == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSN',
                "caption":            lang.APPLIES_TO_SN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSN == 'T' || data.appliesToSN == true) ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    dataSegmentGridClickOK() {
        let dataGrid = getGridInstance(this.dataSegmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dataSegmentFindFormGridClickOK(selectedRows);
        angular.element('#dataSegmentQuery').modal('hide');
        this.clearFields();
    }

    dataSegmentGridClickCancel() {
        this.clearFields();
        if ( parentScope.dataSegmentFindFormClickCancel ) {
            parentScope.dataSegmentFindFormClickCancel();
        }
    }

    setDefaultValues() {
        this.appliesToAM = self.isFromAM ? true : undefined;
        this.appliesToDM = self.isFromDM ? true : undefined;
        this.appliesToGT = self.isFromGT ? true : undefined;
        this.appliesToSN = self.isFromSN ? true : undefined;
        this.appliesToCA = self.isFromCA ? true : undefined;
        this.appliesToNC = self.isFromNC ? true : undefined;
        this.appliesToCH = self.isFromCH ? true : undefined;
        this.appliesToRI = self.isFromRI ? true : undefined;
        this.appliesToIP = self.isFromIP ? true : undefined;
        this.appliesToSR = self.isFromSR ? true : undefined;
        this.appliesToAPQ = self.isFromAPQ ? true : undefined;
        this.appliesToCM = self.isFromCM ? true : undefined;
        this.appliesToRSK = self.isFromRSK ? true : undefined;
        this.appliesToFME = self.isFromFME ? true : undefined;
        this.appliesToFleetManagement = self.isFromFleetManagement ? true : undefined;
        this.disableAppliesToOperation = self.disableAppliesToOperation;
        if (this.appliesToAM || this.appliesToDM || this.appliesToGT || this.appliesToSN || this.appliesToCA || this.appliesToNC || this.appliesToCH || this.appliesToRI || this.appliesToIP || this.appliesToSR || this.appliesToAPQ || this.appliesToRSK || this.appliesToFME || this.appliesToFleetManagement || this.forEventType || this.appliesToCM) {
            this.appliesToOperation = undefined;
        } else if (self.isFromIM) {
            this.appliesToOperation = false;
        }
        if (this.appliesToAM || this.appliesToDM || this.appliesToGT || this.appliesToSN || this.appliesToCA || this.appliesToNC || this.appliesToCH || this.appliesToRI || this.appliesToIP || this.appliesToSR || this.appliesToAPQ || this.appliesToRSK || this.appliesToFME || this.appliesToOperation || this.forEventType || this.appliesToCM) {
            this.appliesToFleetManagement = undefined;
        } else if (self.isFromIM) {
            this.appliesToFleetManagement = false;
        }
    }

    clearFields() {
        this.findForm = {} ;
        this.segmentName = "";
        this.segmentType = "";
        this.appliesToOperation = true;
        this.forEventType = null;
        this.forEventBusinessUnit = null;
        this.setDefaultValues();
        if (!this.fromEmbeded) {
            this.dataCaptureLevel = "";
        }
        this.dataSegmentRowData = {};
    }
}

export function openDataSegmentFindForm( pageScope, selectionModeSingle, params, timedelay, embedded, fromSpecificInstruction, fromOperationCode) {
    angular.element('#dataSegmentQuery').modal('show');
    angular.element('#fdatasegmentQuery').trigger('click');
    if (embedded && embedded == true) {
        embeddedHtml = embedded;
    } else {
        embeddedHtml = false;
    }
    if (self) {
        self.isFromSpecificInstruction = fromSpecificInstruction;
        self.isFromOperationCode = fromOperationCode;
        self.isFromNC = params && params.appliesTo == 'NC';
        self.isFromCA = params && params.appliesTo == 'CA';
        self.isFromAM = params && params.appliesTo == 'AM';
        self.isFromCH = params && params.appliesTo == 'CH';
        self.isFromDM = params && params.appliesTo == 'DM';
        self.isFromIP = params && params.appliesTo == 'IP';
        self.isFromRI = params && params.appliesTo == 'RI';
        self.isFromSN = params && params.appliesTo == 'SN';
        self.isFromGT = params && params.appliesTo == 'GT';
        self.isFromSR = params && params.appliesTo == 'SR';
        self.isFromAPQ = params && params.appliesTo == 'APQ';
        self.isFromRSK = params && params.appliesTo == 'RSK';
        self.isFromFME = params && params.appliesTo == 'FME';
        self.isFromIM = params && params.appliesTo == 'IM';
        self.isFromCM = params && params.appliesTo == 'CM';
        self.isFromFleetManagement = params && params.appliesTo == 'fleetManagement';
        self.disableAppliesToOperation = params && params.disableAppliesToOperation;
        self.forEventType = params && params.forEventType ? params.forEventType : null;
        self.forEventBusinessUnit = params && params.forEventBusinessUnit ? params.forEventBusinessUnit : null;
        self.setup(params.fromEngr);
    }
    parentScope = pageScope;
    lookupParams = params;
    if ( selectionModeSingle ) {
        if ( selectionModeSingle == true ) {
            singleSelect = true;
        } else {
            singleSelect = false;
        }
    } else {
        singleSelect = false;
    }
}

export function focusBackModalWhenDataSegmentFindFormHide() {
    registerEventToFocusBackModalOnceFrontModalHide("#dataSegmentQuery");
}

export default DataSegmentFindFormController;
