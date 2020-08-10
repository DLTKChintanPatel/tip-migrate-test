// LINT_TAG FBFA5AC3D20E38BF50B7C1651DDAECCB8E32FABAF5F803369A3D15121F15FB18
'use strict';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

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

    createRiLabels() {
        if (this.userData.businessUnitObj.printCsvLblFile == 'T') {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.messageDialogBoxService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createCsv();
                    }
                });
            } else {
                this.createCsv();
            }
        } else {
            this.form = {
                "riLabelOption": '1'
            };
            angular.element('#rilabeloptionmodal').modal('show');
        }
    }

    riLabelOptionOk () {
        this.form.lotQty = this.domain.modifiedRiIdentRec.riRecord.lotQty;
        if (this.domain.modifiedRiIdentRec.riRecord.qtyAccepted != 1) {
            this.form.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
            this.form.completeLabelCount = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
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
            this.form.qtyAccepted = 1;
        }
        if (this.form.qtyAccepted > 0) {
            if (this.form.completeLabelCount > 0) {
                this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
                this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
            } else {
                if (this.form.qtyPerLabel < 1) {
                    this.form.qtyPerLabel = 1;
                }
                this.form.completeLabelCount = Math.floor(this.form.qtyAccepted / this.form.qtyPerLabel);
                this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
            }
        } else {
            this.form.completeLabelCount = 0;
            this.form.qtyPerLabel = 1;
            this.form.oddLabelQty = 0;
        }
    }

    updatedCompleteLabelCount () {
        if (this.form.completeLabelCount > this.form.qtyAccepted) {
            this.form.completeLabelCount = this.form.qtyAccepted;
        } else if (this.form.completeLabelCount < 1) {
            this.form.completeLabelCount = 1;
        }
        if (this.form.completeLabelCount > 0) {
            this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    updatedQtyPerLabel () {
        if (this.form.qtyPerLabel < 1) {
            this.form.qtyPerLabel = 1;
        }
        this.completeLabelCount = Math.floor(this.form.qtyAccepted / this.form.qtyPerLabel);
        this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
    }

    qtyPerLabelOk () {
        this.printLabels(0);
    }

    printLabels (i) {
        if (i < this.form.completeLabelCount) {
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
    }

    printLabel (qty) {
        let form = this.createLabelDownloadForm(qty);
        form.submit();
        document.body.removeChild( form );
    }

    createLabelDownloadForm (qty) {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/ri/downloadLabel';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToLabelDownloadForm( form, qty );

        document.body.appendChild( form );
        return form;
    }

    addFieldsToLabelDownloadForm ( form, qty ) {
        let data = JSON.stringify( this.prepParamsForLabel(qty) );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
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
            "iitype":          this.domain.modifiedRiIdentRec.riRecord.iitype
        };
    }

    createCsv () {
        let form = this.constructCsvDownloadForm();
        form.submit();
        document.body.removeChild( form );
    }

    constructCsvDownloadForm () {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/ri/downloadCSV';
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
}

export function openRiLabelModal() {
    childscope.createRiLabels();
}

export default riLabelController;
