// LINT_TAG BEEEBED844FAA7F31F558CAA327B00A3B46CF995562DAC9A4D91CBF64DC088F7
'use strict';
import $log from 'hlog';

//var parentScope = {};
var motdChildScope = {};

class MotdPopUpController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService) {
        this.name = 'motdPopUp';
        this.dataService = dataService;
		let self = this;
        this.scope = $scope;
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
        this.currentRecordIndex = -1;
        this.currMotdText = "";
        this.getPopupData();
    }

    getPopupData() {
        let params = {
            moduleCode: "AC"
        }

        this.dataService.getMotd(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#popMotdModal').modal('hide');
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentRecordIndex = 0;
                if(data.data && data.data.motdList && (data.data.motdList.length > 0)) {
                    this.motdList = data.data.motdList;
                    this.currMotd = this.motdList[this.currentRecordIndex];
                    this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
                    //this.loadMotdMemo(data.data);
                }
            }
        })
    }

    loadMotdMemo(motdData, index) {
        if (motdData) {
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

    // loadMotdMemo(motdData, index) {
    //     if (motdData) {
    //         this.motdList = motdData.motdList;
    //         this.currentRecordIndex = index;
    //         this.currMotd = motdData.motdList[index];
    //         let motdTextParams = {
    //             "moduleType":   "G",
    //             "rStatus":      "A",
    //             "mtsn":         this.currMotd.motdMtsn,
    //             "businessUnit": this.userData.businessUnit
    //         };

    //         this.dataService.getMemoText( motdTextParams )
    //             .then( data => {
    //                 this.currMotdText = data.data.text;
    //             } );
    //     }
    // }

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

    changeRecord() {
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        //this.scope.$broadcast('MOTD_POP_RECORD_CHANGED');
    }

}

export function popTheMotdPopUp(pageScope) {
    //parentScope = pageScope;

    motdChildScope.initialize();
}


export default MotdPopUpController;