// LINT_TAG 81004A131403BC4589E004C1AA79A3EF85650E81984217961C5550AB62C17B79
'use strict';
import $log from 'hlog';
import ncVoidController from '../ncVoid.controller';

class ncVoidFormController extends ncVoidController {
    constructor(ncVoidFormService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidForm', dataService, ncvoiddomain, ncVoidFormService, $state, $stateParams, $q, $scope, $timeout);

        this.ncVoidFormService = ncVoidFormService;
        this.isVoidAllowed = false;

        this.initialize();

        var self = this;
        $scope.$on( 'NC_VOID_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    initialize() {
        $log.info("initialize domain", this.domain);
        if ( this.domain &&  this.domain.currentVoidRecord && this.domain.currentVoidRecord.businessUnit) {
            this.query = angular.copy(this.domain.currentVoidRecord);
            this.getNcType(this.query).then((ncType)=>{
                this.isVoidAllowed = this.isVoidAllowedForNcTypeRev(this.query, ncType);
            });
        } else {
            this.query = {};
        }

        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
        this.assignUILayoutDataSources(this.standardView);
    }

    getNcType(currentVoidRecord) {
        let params = {
            "typeCode":     currentVoidRecord.ncType,
            "typeRev":      currentVoidRecord.ncTypeRev,
            "businessUnit": currentVoidRecord.businessUnit,
        };

        return this.ncVoidFormService.getNcType(params).then( data=>{
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
                return {};
            } else {
                let ncType = angular.copy(data.ncType);
                return ncType;
            }
        });
    }

    isVoidAllowedForNcTypeRev(ncRecord, ncType) {
        let isVoidAllowed = false;
        let ncStatus = ncRecord.ncStatus;

        if (!(this.objectIsEmpty(ncType) || this.objectIsEmpty(ncRecord))
                && ((ncStatus == 'NEW' && ncType.alwVdFromNew == 'T')
                || (ncStatus == 'WPD' && ncType.alwVdFromPre == 'T')
                || (ncStatus == 'SPR' && ncType.alwVdFromSpr == 'T')
                || (ncStatus == 'WCA' && ncType.alwVdFromCca == 'T')
                || (ncStatus == 'WD' && ncType.alwVdFromDis == 'T')
                || (ncStatus == 'WA' && ncType.alwVdFromApp == 'T')
                || (ncStatus == 'WCL' && ncType.alwVdFromWcl == 'T')
                || (ncStatus == 'CLS' && ncType.alwVdFromCls == 'T'))) {
            isVoidAllowed = true;
        }

        return isVoidAllowed;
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
                "dataSourceName": "query",
                "bindValue":      "ncnumber",
                "helpdoc_key":    "NC_NUMBER"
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
                "dataSourceName": "query",
                "bindValue":      "ncRev",
                "helpdoc_key":    "REVISION"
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
                "dataSourceName": "query",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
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
                "dataSourceName": "query",
                "bindValue":      "ncQtyNc",
                "helpdoc_key":    "QUANTITY_NONCONFORMING"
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
                "dataSourceName": "query",
                "bindValue":      "ncWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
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
                "bindValue":      "workOrder",
                "helpdoc_key":    "WORK_ORDER"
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
                "dataSourceName": "query",
                "bindValue":      "ncRecNum",
                "helpdoc_key":    "RECEIVER_NUMBER"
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
                "dataSourceName": "query",
                "bindValue":      "ncPo",
                "helpdoc_key":    "PO_NUMBER"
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
                "dataSourceName": "query",
                "bindValue":      "ncLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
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
                "dataSourceName": "query",
                "bindValue":      "ncSupplier",
                "helpdoc_key":    "SUPPLIER"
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
                "dataSourceName": "query",
                "bindValue":      "ncSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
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
                "dataSourceName": "query",
                "bindValue":      "ncInspector",
                "helpdoc_key":    "AUTHOR"
            },
            {
                "id":             "ncDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncDateCreat",
                "helpdoc_key":    "DATE_CREATED"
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
                "dataSourceName": "query",
                "bindValue":      "ncLocation",
                "helpdoc_key":    "LOCATION_CODE"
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
                "dataSourceName": "query",
                "bindValue":      "ncFailChain",
                "helpdoc_key":    "FAILURE_CHAIN"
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
                "dataSourceName": "query",
                "bindValue":      "ncReferenceDoc",
                "helpdoc_key":    "REFERENCE_DOCUMENT"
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
                "bindValue":      "cntLine",
                "helpdoc_key":    "NUMBER_OF_LINE_ITEMS"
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
                "bindValue":      "cntCause",
                "helpdoc_key":    "NUMBER_OF_CAUSE"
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
                "bindValue":      "cntDisp",
                "helpdoc_key":    "NUMBER_OF_DISPOSITION"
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
                "bindValue":      "cntAppr",
                "helpdoc_key":    "NUMBER_OF_APPROVALS"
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
                "bindValue":      "cntClose",
                "helpdoc_key":    "NUMBER_OF_CLOSURES"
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
        this.getVoidAttachmentSetting();
        angular.element('#voidCommentModal').modal('show');
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentsAttachmentSaveEvent(grp) {
        this.query.attachmentGrp = grp;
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
        this.doVoid();
    }

    removeCurrentRecord() {
        this.removeFromGrid();
        if ( this.domain.voidGridData.length > 0 ) {
            this.setRecord(this.domain.voidGridData[this.domain.currentVoidIndex]);
            this.query = angular.copy(this.domain.currentVoidRecord);
        } else {
            this.query = {};
        }
    }

    removeFromGrid() {
        this.domain.voidGridData.splice(this.domain.currentVoidIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentVoidRecord, 'ncsn', 'businessUnit');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.voidGridData.length == 0) {
                this.domain.currentVoidIndex = -1;
                this.domain.currentVoidRecord = null;
            } else if (this.domain.currentVoidIndex == this.domain.voidGridData.length) {
                this.domain.currentVoidIndex--;
            }
        }
    }

    changeSelectedRow() {
        this.initialize();
    }

    doVoid() {
        $log.info("doVoid", this.query.voidComment);

        var self = this;
        this.ncVoidFormService.voidNonconform(this.query).then( data=>{
            $log.info("doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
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

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.query.voidComment',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ncVoidFormController;