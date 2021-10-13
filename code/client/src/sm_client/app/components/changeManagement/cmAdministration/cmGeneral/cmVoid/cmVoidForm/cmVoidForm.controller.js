// LINT_TAG 2C0C2A75689891339BB5CC5056EDAE118AA1EDEF60194C48938850938062771F
'use strict';
import $log from 'hlog';
import CmVoidController from '../cmVoid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';

class CmVoidFormController extends CmVoidController {
    constructor(cmVoidFormService, dataService, $state, cmVoidDomain, cmVoidService, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('cmVoidForm', dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.cmVoidFormService = cmVoidFormService;

        this.initialize();

        let self = this;
        $scope.$on( 'CM_VOID_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    initialize() {
        $log.info("initialize domain", this.domain);
        this.changeSelectedRow();

        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "cmNumber",
                "elementType":    "input",
                "displayLabelID": "CM_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      12,
                "bindValue":      "cmnumber",
                "helpdoc_key":    "CM_NUMBER"
            },
            {
                "id":             "cmType",
                "elementType":    "input",
                "displayLabelID": "CM_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      4,
                "bindValue":      "cmType",
                "helpdoc_key":    "CM_TYPE"
            },
            {
                "id":             "cmStatus",
                "elementType":    "input",
                "displayLabelID": "CM_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      3,
                "bindValue":      "cmStatus",
                "helpdoc_key":    "CM_STATUS"
            },
            {
                "id":             "cmPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      50,
                "bindValue":      "cmPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "cmPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      20,
                "bindValue":      "cmPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "cmSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      255,
                "bindValue":      "cmSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "cmWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "voidData",
                "maxlength":      10,
                "bindValue":      "cmWhoResp",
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
                "dataSourceName": "voidData",
                "maxlength":      8,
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
                "dataSourceName": "voidData",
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
                "dataSourceName": "voidData",
                "maxlength":      3,
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
    }

    confirmVoid() {
        let warningMessage = this.vari[0].WARNING_VOID_DOCUMENT;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.setVoidAttachmentSetting();
                    angular.element('#voidCommentModal').modal('show');
                }
            });
    }

    setVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CM",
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
        this.voidData.voidAttachmentGrp = grp;
    }

    voidCommentCancel() {
        cancelAttachmentBars([ this.commentsAttachSettings ]).then(() => {
            angular.element('#voidCommentModal').modal('hide');
            this.voidData.voidComment = "";
        });
    }

    voidCommentOK() {
        saveAttachmentBars([ this.commentsAttachSettings ]).then(() => {
            angular.element('#voidCommentModal').modal('hide');
            this.doVoid();
        });
    }

    removeCurrentRecord() {
        this.domain.currentGridResults.splice(this.domain.currentVoidIndex, 1);
        if ( this.domain.voidGridData.length > 0 ) {
            let index = this.domain.voidGridData.findIndex((obj) => {
                return obj.cmsn == this.domain.currentVoidRecord.cmsn
                    && obj.businessUnit == this.domain.currentVoidRecord.businessUnit;
            });

            if (index > -1) {
                this.domain.voidGridData.splice(index, 1);
            }

            this.domain.currentVoidIndex = 0;
            this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
            this.voidData = angular.copy(this.domain.currentVoidRecord);
        } else {
            this.domain.currentVoidIndex = -1;
            this.domain.currentVoidRecord = {};
            this.voidData = {};
        }
    }

    changeSelectedRow() {
        if ( this.domain ) {
            this.voidData = angular.copy(this.domain.currentVoidRecord);
            this.assignUILayoutDataSources(this.criticalView);
        } else {
            this.voidData = {};
        }
    }

    doVoid() {
        let self = this;
        this.cmVoidFormService.voidCm(this.voidData).then( data=>{
            if ( data.message ) {
                let msg = self.getVariMessage(data.message);
                if (data.message == "CM_TYPE_VOID_STATUS_WARN") {
                    msg = msg.replace("%1%", this.voidData.cmStatus);
                }

                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    self.removeCurrentRecord();
                    if (self.domain.currentVoidIndex > -1) {
                        this.navigateToPage("cmvoidlist", null, true);
                    } else {
                        this.navigateToPage("cmvoidquery", null, true);
                    }
                }
            }
        });
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.voidData.voidComment',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default CmVoidFormController;
