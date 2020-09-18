// LINT_TAG 84E44D509F6E29FC84D54236722A3EF6E1F78AD5DC92123F472C16684C7C1B1
'use strict';
import $log from 'hlog';
import ncVoidController from '../ncVoid.controller';

class ncVoidFormController extends ncVoidController {
    constructor(ncVoidFormService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidForm', dataService, ncvoiddomain, ncVoidFormService, $state, $stateParams, $q, $scope, $timeout);
        
        this.ncVoidFormService = ncVoidFormService;
         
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
                "id":             "ncnumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
                "bindValue":      "ncInspector"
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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
                "dataSourceName": "query",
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