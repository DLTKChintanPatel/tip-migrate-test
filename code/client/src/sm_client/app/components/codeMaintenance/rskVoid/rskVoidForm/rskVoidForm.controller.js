// LINT_TAG 96F1A7FDD12AD2A2764D11DBCE0699E96661552F927CA80F71E0FC41FB44BFC
'use strict';
import $log from 'hlog';
import rskVoidController from '../rskVoid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class rskVoidFormController extends rskVoidController {
    constructor(rskVoidFormService, dataService, $state, rskvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rskVoidForm', dataService, rskvoiddomain, rskVoidFormService, $state, $stateParams, $q, $scope, $timeout);

        this.rskVoidFormService = rskVoidFormService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.initialize();

        var self = this;
        $scope.$on( 'RSK_VOID_CHANGED', function () {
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
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "rskNumber",
                "elementType":    "input",
                "displayLabelID": "RSK_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "rsknumber",
                "helpdoc_key":    "RSK_NUMBER"
            },
            {
                "id":             "rskType",
                "elementType":    "input",
                "displayLabelID": "RSK_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "rskType",
                "helpdoc_key":    "RSK_TYPE"
            },
            {
                "id":             "rskStatus",
                "elementType":    "input",
                "displayLabelID": "RSK_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      3,
                "bindValue":      "rskStatus",
                "helpdoc_key":    "RSK_STATUS"
            },
            {
                "id":             "rskPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "rskPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "rskPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "rskPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "rskSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      255,
                "bindValue":      "rskSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "rskWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "rskWhoResp",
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
        this.messageDialogBoxService.show(this.getVariMessage('RSK_VOID_WARNING'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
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
            "moduleType":          "RSK",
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
        var self = this;
        this.rskVoidFormService.voidRsk(this.query).then( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
                    if (self.domain.currentVoidIndex > -1) {
                        this.navigateToPage("rskvoidlist", null, true);
                    } else {
                        this.navigateToPage("rskvoidquery", null, true);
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
            "value":    'vm.query.voidComment',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default rskVoidFormController;