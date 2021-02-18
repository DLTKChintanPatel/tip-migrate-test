// LINT_TAG BBF80F01880D6DBBED5F64F6B7A4648A74B0D0E061B7816B9941BFC2AAC280C2
'use strict';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

var childscope;

class riLabelController extends ReceivingInspectionController {
    constructor(riLabelService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, restService, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super('riLabel', riLabelService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.dataService = dataService;
        this.restService = restService;
        this.riLabelService = riLabelService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        childscope = this;
    }

    createRiLabels(serialList) {
        this.isTraceableRecord = serialList ? true : false;
        if (this.isTraceableRecord) {
            this.riPrintSerialLabelData = serialList;
            this.riPrintSerialLabelGridConfig = this.getRiPrintSerialLabelGridConfig();
            this.selectedSerialList = [];
        }

        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.messageDialogBoxService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createCsv();
                    }
                });
            } else {
                this.createCsv();
            }
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            this.form = {
                "riLabelOption":          '1',
                "printSerialLabelOption": '1',
                "pdfType":                'M',
            };
            angular.element('#rilabeloptionmodal').modal('show');
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData() {
        let riResultCSVData = this.prepParamsForCsv();
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "riResultCSVData": riResultCSVData
        };

        this.dataService.saveLabelData(params).then(data => {
            if ( data.data.message ) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.vari[0].RI_INSP_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    riLabelOptionOk () {
        this.form.lotQty = this.domain.modifiedRiIdentRec.riRecord.lotQty;
        if (this.form.riLabelOption === '6') {
            this.openSerialLabelModal();
        } else if (this.domain.modifiedRiIdentRec.riRecord.qtyAccepted != 1) {
            this.form.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
            this.form.completeLabelCount = null;
            this.form.qtyPerLabel = 1;
            this.form.oddLabelQty = 0;
            angular.element('#riqtyperlabelmodal').modal('show');
        } else {
            this.form.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
            this.form.completeLabelCount = 1;
            this.form.qtyPerLabel = 1;
            this.form.oddLabelQty = 0;
            this.printLabels(0);
        }
    }

    updatedQtyAccepted () {
        if (this.form.qtyAccepted > this.form.lotQty) {
            this.form.qtyAccepted = this.form.lotQty;
        } else if (this.form.qtyAccepted < 0) {
            this.form.qtyAccepted = null;
        }
        if (this.form.qtyAccepted && this.form.completeLabelCount && this.form.qtyAccepted > 0 && this.form.completeLabelCount > 0 && this.form.qtyAccepted >= this.form.completeLabelCount) {
            this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    updatedCompleteLabelCount () {
        if (this.form.completeLabelCount < 1) {
            this.form.completeLabelCount = null;
        } else if (this.form.qtyAccepted && this.form.completeLabelCount && this.form.qtyAccepted > 0 && this.form.completeLabelCount > 0 && this.form.qtyAccepted >= this.form.completeLabelCount) {
            this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    updatedQtyPerLabel () {
        if (this.form.qtyPerLabel < 1) {
            this.form.qtyPerLabel = null;
        } else if (this.form.qtyAccepted && this.form.qtyPerLabel && this.form.qtyAccepted > 0 && this.form.qtyPerLabel > 0) {
            this.completeLabelCount = Math.floor(this.form.qtyAccepted / this.form.qtyPerLabel);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    qtyPerLabelOk () {
        this.printLabels(0);
    }

    printLabels (i) {
        if (this.form.riLabelOption === '6') {
            let dataGrid = getGridInstance(this.riPrintSerialLabelGridContainer);
            if (this.form.printSerialLabelOption === '1' || dataGrid.getSelectedRowsData().length > 0) {
                if (this.form.printSerialLabelOption === '1') {
                    this.selectedSerialList = this.riPrintSerialLabelData.map(x => x.serialNumber);
                } else {
                    this.selectedSerialList = dataGrid.getSelectedRowsData().map(x => x.serialNumber);
                }
                this.printLabel(-1);
            }
        } else if (i < this.form.completeLabelCount) {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.messageDialogBoxService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printLabel(this.form.qtyPerLabel);
                        this.printLabels(i + 1);
                    }
                });
            } else {
                this.printLabel(this.form.qtyPerLabel);
                this.printLabels(i + 1);
            }
        } else if (this.form.oddLabelQty > 0) {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.messageDialogBoxService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printLabel(this.form.oddLabelQty);
                    }
                });
            } else {
                this.printLabel(this.form.oddLabelQty);
            }
        }
        let dataGrid = getGridInstance(this.riPrintSerialLabelGridContainer);
        dataGrid.deselectAll();
    }

    printLabel (qty) {
        var params = this.prepParamsForLabel(qty);
        this.riLabelService.downloadRiLabel(params).then(result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
            angular.element('#processReport').modal('hide');
        });
    }

    prepParamsForLabel (qty) {
        return {
            "riLabelOption":   this.form.riLabelOption,
            "receiverNum":     this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "poNumber":        this.domain.modifiedRiIdentRec.riRecord.poNumber,
            "lineNumber":      this.domain.modifiedRiIdentRec.riRecord.lineNumber,
            "partNumber":      this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "partRevision":    this.domain.modifiedRiIdentRec.riRecord.partRevision,
            "partDesc":        this.domain.riIdentRec.partDesc,
            "supplier":        this.domain.modifiedRiIdentRec.riRecord.supplier,
            "shelfLifeExpire": this.frmtDateToDate(this.domain.modifiedRiIdentRec.riRecord.shelfLifeExpire),
            "lotQty":          this.domain.modifiedRiIdentRec.riRecord.lotQty,
            "acceptedQty":     this.domain.modifiedRiIdentRec.riRecord.qtyAccepted,
            "qty":             qty,
            "inspectedBy":     this.domain.modifiedRiIdentRec.riRecord.inspBy,
            "siteCode":        this.domain.modifiedRiIdentRec.riRecord.siteCode,
            "dateRec":         this.frmtDateToDate(this.domain.modifiedRiIdentRec.riRecord.dateRec),
            "dateCompleted":   this.frmtDateToDate(this.domain.modifiedRiIdentRec.riRecord.dateCompleted),
            "uom":             this.domain.modifiedRiIdentRec.riRecord.inventoryUom,
            "job":             this.domain.modifiedRiIdentRec.riRecord.wdsProject,
            "iitype":          this.domain.modifiedRiIdentRec.riRecord.iitype,
            "serialList":      this.selectedSerialList,
            "pdfType":         this.form.pdfType,
        };
    }

    createCsv () {
        let form = this.constructCsvDownloadForm();
        form.submit();
        document.body.removeChild( form );
    }

    constructCsvDownloadForm () {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + 'ri/downloadCSV';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToCsvDownloadForm( form );

        document.body.appendChild( form );
        this.messageDialogBoxService.show(this.vari[0].CSV_CREATED, this.enums.MESSAGE_DIALOG_BOX.OK);
        return form;
    }

    addFieldsToCsvDownloadForm ( form ) {
        let data = JSON.stringify( this.prepParamsForCsv() );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    prepParamsForCsv () {
        return {
            "receiverNum":     this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "poNumber":        this.domain.modifiedRiIdentRec.riRecord.poNumber,
            "lineNumber":      this.domain.modifiedRiIdentRec.riRecord.lineNumber,
            "partNumber":      this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "partDesc":        this.domain.riIdentRec.partDesc,
            "partRevision":    this.domain.modifiedRiIdentRec.riRecord.partRevision,
            "supplier":        this.domain.modifiedRiIdentRec.riRecord.supplier,
            "shelfLifeExpire": this.frmtDateToDate(this.domain.modifiedRiIdentRec.riRecord.shelfLifeExpire),
            "lotQty":          this.domain.modifiedRiIdentRec.riRecord.lotQty,
            "acceptedQty":     this.domain.modifiedRiIdentRec.riRecord.qtyAccepted,
            "inspectedBy":     this.domain.modifiedRiIdentRec.riRecord.inspBy,
            "remarks":         this.domain.modifiedRiIdentRec.riRecord.resultText,
            "siteCode":        this.domain.modifiedRiIdentRec.riRecord.siteCode,
            "wdsProject":      this.domain.modifiedRiIdentRec.riRecord.wdsProject,
            "projectDesc":     this.domain.riIdentRec.projectDesc,
            "dateCompleted":   this.frmtDateToDate(this.domain.modifiedRiIdentRec.riRecord.dateCompleted),
            "uom":             this.domain.modifiedRiIdentRec.riRecord.inventoryUom,
            "serialList":      this.domain.RITraceableResultData.map( entry => {
                return {
                    "serialNumber": entry.serialNum,
                    "lotCode":      entry.lotCode
                };
            } )
        };
    }

    openSerialLabelModal() {
        this.riPrintSerialLabelGridConfig = this.getRiPrintSerialLabelGridConfig();
        this.riPrintSerialLabelGridContainer = this.enums.RI_PRINT_SERIAL_LABEL_GRID_CONTAINER;
        this.riPrintSerialLabelGenericName = this.enums.RI_PRINT_SERIAL_LABEL_GRID_GENERIC_NAME;
        angular.element('#riserialmodal').modal('show');

        self.timeout(() => {
            getGridInstance(this.RITraceableResultGridContainer).refresh();
            getGridInstance(this.RITraceableResultGridContainer).repaint();
        }, 0);
    }

    getRiPrintSerialLabelGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.riLabelService.getSeiralListColumns(this.vari[0]);
        let self = this;
        let superContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectAll();
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.changeSelectedRow(e.data);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.riPrintSerialLabelGridContainer, self.riPrintSerialLabelGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPrintSerialLabelGridContainer, self.riPrintSerialLabelGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    changeSelectedRow(record) {
        let dataGrid = getGridInstance(this.riPrintSerialLabelGridContainer);
        dataGrid.selectRows(record, false);
    }
}

export function openRiLabelModal(serialList) {
    childscope.createRiLabels(serialList);
}

export default riLabelController;
