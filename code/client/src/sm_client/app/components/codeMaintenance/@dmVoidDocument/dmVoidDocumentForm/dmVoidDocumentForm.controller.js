// LINT_TAG D0333A359FFB3CB85C04E94F9DCFC8B0E80EBBF83070A3A80F36934E6371C79E
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';

class dmVoidDocumentFormController extends dmVoidDocumentController {
    constructor(dmVoidDocumentFormService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentForm', dataService, dmvoiddocumentdomain, dmVoidDocumentFormService, $state, $stateParams, $q, $scope, $timeout);
        
        this.dmVoidDocumentFormService = dmVoidDocumentFormService;
         
        this.initialize();

        var self = this;
        $scope.$on( 'NC_VOID_CHANGED', function () {
            self.changeSelectedRow();
        } );

    }

    initialize() {
        $log.info("initialize domain", this.domain);
        if ( this.domain ) {
            this.query = angular.copy(this.domain.currentVoidRecord);
        } else {
            this.query = {};
        }
       
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.criticalView, this.standardView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
        this.assignUILayoutDataSources(this.standardView);  
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "dmnumber",
                "elementType":    "input",
                "displayLabelID": "DM_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmnumber"
            },
            {
                "id":             "dmRev",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmRev"
            },
            {
                "id":             "dmStatus",
                "elementType":    "input",
                "displayLabelID": "DM_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmStatus"
            },
            {
                "id":             "dmQtyNc",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_NONCONFORMING",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmQtyNc"
            },
            {
                "id":             "dmWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmWhoResp"
            },
            {
                "id":             "workOrder",
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "workOrder"
            },
            {
                "id":             "dmRecNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmRecNum"
            },
            {
                "id":             "dmPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmPo"
            },
            {
                "id":             "dmLn",
                "elementType":    "input",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmLn"
            },
            {
                "id":             "dmSupplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmSupplier"
            },
            {
                "id":             "dmSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmSupPn"
            },
            {
                "id":             "dmInspector",
                "elementType":    "input",
                "displayLabelID": "AUTHOR",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmInspector"
            },
            {
                "id":             "dmDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmDateCreat"
            },
            {
                "id":             "dmLocation",
                "elementType":    "input",
                "displayLabelID": "LOCATION_CODE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmLocation"
            },
            {
                "id":             "dmFailChain",
                "elementType":    "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmFailChain"
            },
            {
                "id":             "dmReferenceDoc",
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dmReferenceDoc"
            }
        ];

        this.standardView = [
            {
                "id":             "cntLine",
                "elementType":    "number",
                "displayLabelID": "NUMBER_LINE_ITEMS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cntLine"
            },
            {
                "id":             "cntCause",
                "elementType":    "number",
                "displayLabelID": "NUMBER_CAUSE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cntCause"
            },
            {
                "id":             "cntDisp",
                "elementType":    "number",
                "displayLabelID": "NUMBER_DISPOSITION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cntDisp"
            },
            {
                "id":             "cntAppr",
                "elementType":    "number",
                "displayLabelID": "NUMBER_APPROVAL",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cntAppr"
            },
            {
                "id":             "cntClose",
                "elementType":    "number",
                "displayLabelID": "NUMBER_CLOSURE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cntClose"
            }
        ];
    }

    confirmVoid() {
        this.warningMessage = this.vari[0].CONFIRM_VOID_NC;
        angular.element('#warningVoidYesNo').modal('show');
    }

    clickWarningYes() {
        angular.element('#warningVoidYesNo').modal('hide');
        //TODO 
        angular.element('#voidCommentModal').modal('show');
    }

    clickWarningNo() {
        angular.element('#warningVoidYesNo').modal('hide');
    }

    voidCommentCancel() {
        angular.element('#voidCommentModal').modal('hide');
        this.query.voidComment = "";
        this.doVoid();
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        this.doVoid()
    }

    removeCurrentRecord() {
        this.domain.voidGridData.splice(this.domain.currentVoidIndex, 1);
        if ( this.domain.voidGridData.length > 0 ) {
            this.domain.currentVoidIndex = 0;
            this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
            this.query = angular.copy(this.domain.currentVoidRecord);
        } else {
            this.domain.currentVoidIndex = -1;
            this.domain.currentVoidRecord = {};
            this.query = {};
        }
    }

    changeSelectedRow() {
        this.initialize();
    }

    doVoid() {
        $log.info("doVoid", this.query.voidComment);
        
        var self = this;
        this.dmVoidDocumentFormService.voidNonconform(this.query).then( data=>{
            $log.info("doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessDMVoidDocumentForm').modal('show');
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
                    if (self.domain.currentVoidIndex > -1) {
                        this.navigateToPage("dmvoiddocumentlist", null, true);
                    } else {
                        this.navigateToPage("dmvoiddocumentquery", null, true);
                    }
                }
            }
        });
    }

    warningClickOk() {
        angular.element('#warningMessDMVoidDocumentForm').modal('hide');
    }
}

export default dmVoidDocumentFormController;