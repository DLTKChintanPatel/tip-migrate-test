// LINT_TAG 2C0966DD8C7179EFD53F9922319BE22BE1689772215AB272960A47FD0CE84D0A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class MotdController extends ComponentController {
    // constructor(name, dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
    constructor(name, motdService, dataService, $state, motdDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, motdDomain);
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = motdDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.motdService = motdService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allAttachmentBarSettings = [];
        // This check prevents multiple server call for loading the same data in MOTD screens.
        // Child Controllers send their own services when extending this controller.
        // Hence, only when navigating to MOTD screens from non-MOTD screens, the modtdService.getToolTypetoStockRoom definition is available.
        if (this.motdService.getToolTypeToStockRoom) {
            this.loadAssetTypeStockRoomList();
        }

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        this.domain.readOnly = this.domain.accessType != 'E';

        console.log("Motd:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "motd tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    isViewOnly() {
        if (this.domain.accessType != 'E') {
            return true;
        }
        if (this.domain.selectedRow && this.domain.selectedRow.businessUnit != this.userData.businessUnit) {
            return true;
        }
        return false;
    }

    loadAssetTypeStockRoomList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.domain.assetTypeStockRoomList = [];
        this.motdService.getToolTypeToStockRoom(request).then((data)=>{
            this.domain.gtAccessList = data.gtAccess || [];
            if (this.domain.gtAccessList.length > 0) {
                this.domain.gtAccessList.forEach(gtAccess => {
                    let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(gtAccess);
                    this.domain.assetTypeStockRoomList.push(assetTypeStockRoomDesc);
                });
            }
        });
    }

    saveMotdData(status) {
        let params = {};
        params.gmotdPk = this.domain.selectedRow.gmotdPk;
        params.motdTitle = this.domain.selectedRow.motdTitle;
        params.businessUnit = this.domain.selectedRow.businessUnit ? this.domain.selectedRow.businessUnit : this.userData.businessUnit;
        params.expireDate = this.domain.selectedRow.expireDate;
        params.readEveryLogin = this.domain.selectedRow.readEveryLogin;
        params.appliesToAc = this.domain.selectedRow.appliesToAc;
        params.appliesToCa = this.domain.selectedRow.appliesToCa;
        params.appliesToGt = this.domain.selectedRow.appliesToGt;
        params.appliesToIp = this.domain.selectedRow.appliesToIp;
        params.appliesToNc = this.domain.selectedRow.appliesToNc;
        params.appliesToRi = this.domain.selectedRow.appliesToRi;
        params.appliesToSn = this.domain.selectedRow.appliesToSn;
        params.appliesToSpc = this.domain.selectedRow.appliesToSpc;
        params.appliesToSr = this.domain.selectedRow.appliesToSr;
        params.appliesToAm = this.domain.selectedRow.appliesToAm;
        params.appliesToCh = this.domain.selectedRow.appliesToCh;
        params.appliesToTm = this.domain.selectedRow.appliesToTm;
        params.appliesToDm = this.domain.selectedRow.appliesToDm;
        params.appliesToDmv = this.domain.selectedRow.appliesToDmv;
        params.appliesToSpr = this.domain.selectedRow.appliesToSpr;
        params.appliesToSfe = this.domain.selectedRow.appliesToSfe;
        params.dmvUnrestricted = this.domain.selectedRow.dmvUnrestricted;

        let self = this;
        let isNew = (!this.domain.selectedRow.gmotdPk);
        return this.dataService.saveMotd(params).then(result => {
            $log.info("saveMotdData result: ", result);
            let data = result.data;
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.recordEdited = false;

                if (isNew) {
                    this.domain.motdListGridData.push(data.gMotd);
                    this.domain.currentMotdGridResults.push(data.gMotd);
                    this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
                    this.changeRecord();
                } else {
                    self.domain.selectedRow.gmotdPk = data.gMotd.gmotdPk;
                    this.domain.origRow = angular.copy(this.domain.selectedRow);
                }
            }
        });
    }

    getDefaultValuesForExtension(motdData) {
        return {
            "businessUnit": motdData.businessUnit,
            "motdSn":       motdData.motdSn,
            "gmotdPk":      motdData.gmotdPk,
            "appliesToApq": false,
            "appliesToRsk": false,
            "appliesToFme": false,
            "appliesToCm":  false,
        };
    }

    getParamForExtensionToSave(record, gtDataSource) {
        if (this.objectIsEmpty(record.gMotdExt)) {
            record.gMotdExt = {};
        }
        return {
            ...record.gMotdExt,
            "appliesToApq":          record.gMotdExt.appliesToApq == true ? 'T' : 'F',
            "appliesToRsk":          record.gMotdExt.appliesToRsk == true ? 'T' : 'F',
            "appliesToFme":          record.gMotdExt.appliesToFme == true ? 'T' : 'F',
            "appliesToCm":           record.gMotdExt.appliesToCm == true ? 'T' : 'F',
            "appliesToGtStockRooms": this.getSelectedAppliesToGtStockRooms(gtDataSource),
        };
    }

    getSelectedAppliesToGtStockRooms(gtDataSource) {
        let acGtsnList = [];
        let acGtsnListString = null;

        if (lodash.get(gtDataSource, "selectedAssetTypeStockRoomRel", []).length == 0) {
            return acGtsnListString;
        }

        this.domain.gtAccessList.forEach(gtAccess => {
            let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(gtAccess);
            let rowIndex = gtDataSource.selectedAssetTypeStockRoomRel.findIndex(item => item == assetTypeStockRoomDesc);
            if (rowIndex > -1) {
                acGtsnList.push(gtAccess.acGtsn);
            }
        });
        acGtsnListString = acGtsnList.join(",");
        return acGtsnListString;
    }

    processResponseExtensionForUI(motd) {
        if (this.objectIsEmpty(motd.gMotdExt)) {
            motd.gMotdExt = {};
        }
        motd.gMotdExt.appliesToApq = motd.gMotdExt.appliesToApq == 'T' ? true : false;
        motd.gMotdExt.appliesToRsk = motd.gMotdExt.appliesToRsk == 'T' ? true : false;
        motd.gMotdExt.appliesToFme = motd.gMotdExt.appliesToFme == 'T' ? true : false;
        motd.gMotdExt.appliesToCm = motd.gMotdExt.appliesToCm == 'T' ? true : false;
    }

    addMotd() {
        this.domain.selectedRow = {};
        this.domain.selectedRow.readEveryLogin = false;
        this.domain.selectedRow.appliesToAc = false;
        this.domain.selectedRow.appliesToCa = false;
        this.domain.selectedRow.appliesToGt = false;
        this.domain.selectedRow.appliesToIp = false;
        this.domain.selectedRow.appliesToNc = false;
        this.domain.selectedRow.appliesToRi = false;
        this.domain.selectedRow.appliesToSn = false;
        this.domain.selectedRow.appliesToSpc = false;
        this.domain.selectedRow.appliesToSr = false;
        this.domain.selectedRow.appliesToAm = false;
        this.domain.selectedRow.appliesToCh = false;
        this.domain.selectedRow.appliesToTm = false;
        this.domain.selectedRow.appliesToDm = false;
        this.domain.selectedRow.appliesToSpr = false;
        this.domain.selectedRow.appliesToSfe = false;
        this.domain.selectedRow.dmvUnrestricted = false;
        this.domain.selectedRow.appliesToDmv = false;
        this.domain.selectedRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedRow.gMotdExt = this.getDefaultValuesForExtension(this.domain.selectedRow);
        this.domain.hideCheckAllBtn = false;
        this.recordIsEdited();
        this.$state.go("app.motd.motddetail", {}, { "reload": "app.motd.motddetail" });
    }

    canSaveOrCancel() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    saveMotd(status) {
        this.saveMotdData(status).then(() => {
            this.domain.motdListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.motdListGridData.length > this.domain.currentRecordIndex) {
                // nop
                this.changeRecord();
            } else if (this.domain.motdListGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.motdListGridData.length - 1;
                this.changeRecord();
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.selectedRow = {};
                this.domain.origRow = angular.copy(this.domain.selectedRow);
                this.scope.$broadcast('MOTD_RECORD_CHANGED');
            }
        });
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0]['DELETE_RECORD_CONFIRM'];
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "motd": {
                ...this.domain.selectedRow
            }
        };
        params.motd.expireDate = this.dateToFrmtDate(params.motd.expireDate);
        this.motdService.deleteMotd(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.scope.$broadcast('DELETE_DATA');
            }
        });
    }

    removeFromGrid() {
        this.domain.currentMotdGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.selectedRow));
        if (this.domain.currentMotdGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.selectedRow = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentMotdGridResults.length) {
            this.domain.currentRecordIndex--;
            this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
            //this.setRecord(this.domain.currentMotdGridResults[this.domain.currentRecordIndex]);
        } else {
            //this.setRecord(this.domain.currentMotdGridResults[this.domain.currentRecordIndex]);
            this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
        }
        this.$state.go( this.stateName, {}, { "reload": this.stateName } );
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('SAVE_MOTD_CHANGES');
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.selectedRow = angular.copy(this.domain.currentMotdGridResults[this.domain.currentRecordIndex]);
            this.clearDomainFlags();
            this.scope.$broadcast('CANCEL_MOTD_CHANGES');
        });
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    // navigation
    allowPrev() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = false;
        if (this.domain.currentMotdGridResults) {
            result = (this.domain.currentRecordIndex < (this.domain.currentMotdGridResults.length - 1) ? true : false);
        }
        return result;
    }

    //navigation
    previous() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentMotdGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
        this.domain.origRow = angular.copy(this.domain.selectedRow);
        this.scope.$broadcast('MOTD_RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}

export default MotdController;
