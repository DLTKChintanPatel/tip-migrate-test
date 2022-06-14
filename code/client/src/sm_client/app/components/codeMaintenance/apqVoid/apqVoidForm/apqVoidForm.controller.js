// LINT_TAG CF0CDACCE775C8A09DB8FF326067B9B329AC7277BFCE2666C2354D87A038468A
'use strict';
import $log from 'hlog';
import apqVoidController from '../apqVoid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class apqVoidFormController extends apqVoidController {
    constructor(apqVoidFormService, dataService, $state, apqvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqVoidForm', dataService, apqvoiddomain, apqVoidFormService, $state, $stateParams, $q, $scope, $timeout);

        this.apqVoidFormService = apqVoidFormService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.initialize();

        var self = this;
        $scope.$on( 'APQ_VOID_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    initialize() {
        $log.info("initialize domain", this.domain);
        if ( this.domain ) {
            this.query = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.query = {};
        }

        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "apqnumber",
                "helpdoc_key":    "APQ_NUMBER"
            },
            {
                "id":             "apqType",
                "elementType":    "input",
                "displayLabelID": "APQ_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "apqType",
                "helpdoc_key":    "APQ_TYPE"
            },
            {
                "id":             "apqStatus",
                "elementType":    "input",
                "displayLabelID": "APQ_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      3,
                "bindValue":      "apqStatus",
                "helpdoc_key":    "APQ_STATUS"
            },
            {
                "id":             "apqPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "apqPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "apqPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "apqPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "apqSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      255,
                "bindValue":      "apqSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "apqWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "apqWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":             "whoModified",
                "elementType":    "input",
                "displayLabelID": "REVISED_BY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "whoModified",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      3,
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
    }

    confirmVoid() {
        let warningMessage = this.vari[0].APQ_VOID_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.getVoidAttachmentSetting();
                    angular.element('#voidCommentModal').modal('show');
                }
            });
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "APQ",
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
        this.query.voidAttachmentGrp = grp;
    }

    voidCommentCancel() {
        cancelAttachmentBars([ this.commentsAttachSettings ]).then(() => {
            angular.element('#voidCommentModal').modal('hide');
            this.query.voidComment = "";
        });
    }

    voidCommentOK() {
        saveAttachmentBars([ this.commentsAttachSettings ]).then(() => {
            angular.element('#voidCommentModal').modal('hide');
            this.doVoid();
        });
    }

    removeCurrentRecord() {
        this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
        if ( this.domain.originalGridData.length > 0 ) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
            this.query = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedRecord = {};
            this.query = {};
        }
    }

    changeSelectedRow() {
        this.initialize();
    }

    doVoid() {
        var self = this;
        this.apqVoidFormService.voidApq(this.query).then( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex > -1) {
                        this.navigateToPage("apqvoidlist", null, true);
                    } else {
                        this.navigateToPage("apqvoidquery", null, true);
                    }
                }
            }
        });
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'query.voidComment',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default apqVoidFormController;