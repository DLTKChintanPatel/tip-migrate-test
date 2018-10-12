'use strict';
import $log from 'hlog';
import NcVoidController from '../ncVoid.controller';

class NcVoidFormController extends NcVoidController {
    constructor(ncVoidFormService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('ncVoidForm', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $compile, $timeout);

        this.ncVoidFormService = ncVoidFormService;
        
        this.initialize();
        
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.criticalView, this.standardView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
        this.assignUILayoutDataSources(this.standardView);  
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "ncnumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncnumber"
            },
            {
                "id":             "ncRev",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncRev"
            },
            {
                "id":             "ncStatus",
                "elementType":    "input",
                "displayLabelID": "NC_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncStatus"
            },
            {
                "id":             "ncQtyNc",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_NONCONFORMING",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncQtyNc"
            },
            {
                "id":             "ncWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncWhoResp"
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
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "workOrder"
            },
            {
                "id":             "ncRecNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncRecNum"
            },
            {
                "id":             "ncPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncPo"
            },
            {
                "id":             "ncLn",
                "elementType":    "input",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncLn"
            },
            {
                "id":             "ncSupplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncSupplier"
            },
            {
                "id":             "ncSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncSupPn"
            },
            {
                "id":             "ncInspector",
                "elementType":    "input",
                "displayLabelID": "AUTHOR",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncInspector"
            },
            {
                "id":             "ncDateCreat",
                "elementType":    "date",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncDateCreat"
            },
            {
                "id":             "ncLocation",
                "elementType":    "input",
                "displayLabelID": "LOCATION_CODE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncLocation"
            },
            {
                "id":             "ncFailChain",
                "elementType":    "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncFailChain"
            },
            {
                "id":             "ncReferenceDoc",
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentVoidRecord",
                "bindValue":      "ncReferenceDoc"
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
                "dataSourceName": "domain.currentVoidRecord",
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
                "dataSourceName": "domain.currentVoidRecord",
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
                "dataSourceName": "domain.currentVoidRecord",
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
                "dataSourceName": "domain.currentVoidRecord",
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
                "dataSourceName": "domain.currentVoidRecord",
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
        this.domain.currentVoidRecord.voidComment = "";
        this.doVoid();
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        this.doVoid()
    }

    removeCurrentRecord() {
        this.domain.voidGridData.splice(this.comain.currentVoidIndex, 1);
        if ( this.domain.voidGridData.length > 0 ) {
            this.domain.currentVoidIndex = 0;
            this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
        } else {
            this.domain.currentVoidIndex = -1;
            this.domain.currentVoidRecord = {};
        }
    }

    doVoid() {
        $log.info("doVoid", this.domain.currentVoidRecord.voidComment);
        
        var self = this;
        this.domain.voidNonconform(this.domain.currentVoidRecord).then( data=>{
            $log.info("doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
            } else {
                if ( data.success ) {
                    self.removeCurrectRecord();
                    if (self.domain.currentVoidIndex > -1) {
                        this.navigateToPage("ncvoidlist", null, true);
                    } else {
                        this.navigateToPage("ncvoidquery", null, true);
                    }
                }
            }
        });
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidForm').modal('hide');
    }

}

export default NcVoidFormController;