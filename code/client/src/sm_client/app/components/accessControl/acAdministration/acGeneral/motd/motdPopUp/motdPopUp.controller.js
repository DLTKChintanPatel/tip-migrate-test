// LINT_TAG B23BA406FCFD754C7D55D2638EE9C1B5020E8E9BDD41EF1307E1908E1117B89F
'use strict';
import $log from 'hlog';

//var parentScope = {};
var motdChildScope;
var motdList = [];
import { getDefaultHtmlEditorConfig } from '../../../../../components.controller';

class MotdPopUpController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService) {
        this.name = 'motdPopUp';
        this.dataService = dataService;
        let self = this;
        this.scope = $scope;
        this.motdList = [];
        this.$compile = $compile;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        motdChildScope = this;
    }

    initialize() {
        this.currMotd = {};
        this.motdList = [];
        this.currentRecordIndex = 0;
        this.currMotdText = "";
        this.vari = this.dataService.returnLanguage();
        //this.getPopupData();
        this.fillData();
    }

    // getPopupData() {
    //     let params = {
    //         "moduleCode": "AC"
    //     };

    //     this.dataService.getMotdLastRead(params).then(data => {
    //         if (data.message) {
    //             let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //             angular.element('#popMotdModal').modal('hide');
    //             this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.currentRecordIndex = 0;
    //             if (data.data && data.data.motdList && (data.data.motdList.length > 0)) {
    //                 this.motdList = data.data.motdList;
    //                 this.currMotd = this.motdList[this.currentRecordIndex];
    //                 this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
    //                 //this.loadMotdMemo(data.data);
    //             }
    //         }
    //     });
    // }

    fillData() {
        this.motdList = motdList;
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        this.initializeAttachmentBar();
    }

    loadMotdMemo(motdData, index) {
        if (motdData) {
            this.userData = this.dataService.getUser().getUserData();
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData.motdMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getMemoText( motdTextParams )
                .then( data => {
                    this.currMotdText = data.data.text;
                } );
        }
    }

    initializeAttachmentBar() {
        this.motdAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.currMotd.attachmentGrp,
            "viewingDoc":          false
        };

        let userData = this.userData;
        this.motdAttachmentSettings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        this.motdAttachmentSettings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        this.motdAttachmentSettings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        this.motdAttachmentSettings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!this.motdAttachmentSettings.businessUnit) {
            this.motdAttachmentSettings.businessUnit = userData.businessUnit;
        }
    }

    //navigation
    previous() {
        if (this.motdList && this.motdList.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.motdList && this.motdList.length > 1 && this.currentRecordIndex < this.motdList.length - 1) {
            this.currentRecordIndex++;
            this.changeRecord();
        }
    }

    nextDisabled() {
        return (this.motdList.length - 1 == this.currentRecordIndex);
    }

    prevDisabled() {
        return this.currentRecordIndex == 0;
    }

    changeRecord() {
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        this.initializeAttachmentBar();
        //this.scope.$broadcast('MOTD_POP_RECORD_CHANGED');
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.currMotdText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function popTheMotdPopUp(pageScope, list) {
    //parentScope = pageScope;
    motdList = list;
    if (list.length > 0) {
        motdChildScope.initialize();
    }
}

export default MotdPopUpController;