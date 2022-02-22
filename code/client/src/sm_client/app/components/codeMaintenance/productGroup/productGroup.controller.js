// LINT_TAG 12425DF078C4D65C94A2BBCCFBD1A4E39BFAF31153FE0C15188048750D478BB3
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class ProductGroupController extends CodeMaintenanceController {
    constructor(name, productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, productgroupdomain, $state, $stateParams, $q, $scope);
        this.domain = productgroupdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.productGroupService = productgroupservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmProductGroup953", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        let params = {
            "isNew":              this.domain.newRecord,
            "productGroupRecord": record,
            "businessUnit":       this.userData.businessUnit,
            "isReactivating":     false
        };

        this.dataService.saveUpdateProductGroup( params )
            .then( data => {
                $log.info( 'productGroup: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let productGroupRecord = data.data.productGroupRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(productGroupRecord);
                        this.domain.gridDataResults.push(productGroupRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, productGroupRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = productGroupRecord;
                    }
                    this.domain.currentSelectedRecord = productGroupRecord;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let params = {
            "isNew":              false,
            "productGroupRecord": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isReactivating":     false
        };
        params.productGroupRecord.rstatus = "I";

        this.dataService.saveUpdateProductGroup( params )
            .then( data => {
                $log.info( 'productGroup: ', data );
                if ( data.data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":              false,
                        "productGroupRecord": this.domain.currentSelectedRecord,
                        "businessUnit":       this.userData.businessUnit,
                        "isReactivating":     true
                    };
                    params.productGroupRecord.rstatus = "A";

                    this.dataService.saveUpdateProductGroup( params )
                        .then( data => {
                            $log.info( 'productGroup: ', data );
                            if ( data.data.message ) {
                                this.domain.currentSelectedRecord.rstatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.getVariMessage(data.data.message);
                                warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.segmentScope.$broadcast('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.productgroup.productgrouplist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.productgroup.productgroupquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.productgroup.productgroupformview');
    }
}

export default ProductGroupController;
