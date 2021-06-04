// LINT_TAG EF9C6C5EF5F2E0C8EE287A4863AFC828D1749AB8B8E58741E39EF9225BE659DF
'use strict';
import $log from 'hlog';
import caVoidController from '../caVoid.controller';

class caVoidFormController extends caVoidController {
    constructor(caVoidFormService, dataService, $state, cavoiddomain, $stateParams, $q, $scope, $timeout) {
        super('caVoidForm', dataService, cavoiddomain, caVoidFormService, $state, $stateParams, $q, $scope, $timeout);

        this.caVoidFormService = caVoidFormService;

        this.initialize();

        var self = this;
        $scope.$on( 'CA_VOID_CHANGED', function () {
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
        let combinedArrayOfAllSection = [ this.criticalView ];
        // let combinedArrayOfAllSection = [this.criticalView, this.standardView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
        // this.assignUILayoutDataSources(this.standardView);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "canumber",
                "elementType":    "input",
                "displayLabelID": "CA_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "canumber",
                "helpdoc_key":    "CA_NUMBER"
            },
            {
                "id":             "ncNumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "ncNumber",
                "helpdoc_key":    "NC_NUMBER"
            },
            {
                "id":             "caRev",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      2,
                "bindValue":      "caRev",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      3,
                "bindValue":      "caStatus",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":             "caQtyNc",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_NONCONFORMING",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caQtyNc",
                "helpdoc_key":    "QUANTITY_NONCONFORMING"
            },
            {
                "id":             "caLotQty",
                "elementType":    "input",
                "displayLabelID": "LOT_QUANTITY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caLotQty",
                "helpdoc_key":    "LOT_QUANTITY"
            },
            {
                "id":             "caQtyInsp",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_INSPECTED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caQtyInsp",
                "helpdoc_key":    "QUANTITY_INSPECTED"
            },
            {
                "id":             "caWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "caWhoResp",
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
                "maxlength":      50,
                "bindValue":      "workOrder",
                "helpdoc_key":    "WORK_ORDER"
            },
            {
                "id":             "caRecNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "caRecNum",
                "helpdoc_key":    "RECEIVER_NUMBER"
            },
            {
                "id":             "caSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      255,
                "bindValue":      "caSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "caPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "caPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "caLn",
                "elementType":    "input",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":             "caSupplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caSupplier",
                "helpdoc_key":    "CA_SUPPLIER"
            },
            {
                "id":             "caSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "caSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
            },
            {
                "id":             "caPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "caPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "caDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caDateCreat",
                "helpdoc_key":    "DATE_CREATED"
            },
            {
                "id":             "modLinkFrom",
                "elementType":    "input",
                "displayLabelID": "LINKED_MODULE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "modLinkFrom",
                "helpdoc_key":    "LINKED_MODULE"
            },
            {
                "id":             "modLinkSn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "modLinkSn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            }
        ];

        // this.standardView = [
        //     {
        //         "id":             "cntDiscrep",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_DISCREPANCY",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSourceName": "query",
        //         "bindValue":      "cntDiscrep"
        //     },
        //     {
        //         "id":             "cntCaCo",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_CAUSE_CORRECTIVE_ACTION",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSourceName": "query",
        //         "bindValue":      "cntCaCo"
        //     },
        //     {
        //         "id":             "cntClose",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_CLOSURE",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSourceName": "query",
        //         "bindValue":      "cntClose"
        //     }
        // ];
    }

    confirmVoid() {
        this.warningMessage = this.vari[0].CONFIRM_VOID_CA;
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
            "moduleType":          "CA",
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
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        this.doVoid();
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
        this.caVoidFormService.voidCorrectiveAction(this.query).then( data=>{
            $log.info("doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
                    if (self.domain.currentVoidIndex > -1) {
                        this.navigateToPage("cavoidlist", null, true);
                    } else {
                        this.navigateToPage("cavoidquery", null, true);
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

export default caVoidFormController;