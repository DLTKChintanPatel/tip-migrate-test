// LINT_TAG B69217A2CA5B39945B383B870C2921FADC853C23BE701721500F38FCC6A12B7C
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller';
import { popTheMotdPopUp } from '../motdPopUp/motdPopUp.controller';
import lodash from "lodash";

class MotdDetailController extends MotdController {
    constructor(motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("motdDetail", motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.motdDetailService = motdDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;

        $scope.$on('MOTD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.selectedRow);
        });

        $scope.$on('CANCEL_MOTD_CHANGES', function() {
            self.changeRecordTo(self.domain.selectedRow);
        });

        $scope.$on('DELETE_MOTD_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.selectedRow);
        } );

        $scope.$on('SAVE_MOTD_CHANGES', (event) => {
            this.saveData();
        });
        this.modulesToCheckModSpecificMotd = this.getModulesToCheckModSpecificMotd();
        this.appliesToModuleProperties = this.getAppliesToModuleProperties();
        this.populateAppliesToModuleEnabled();
        this.initDefaultGtDataSource();
        this.defaultUiFields();
    }

    initDefaultGtDataSource() {
        this.gtDataSource = {
            "assetTypeStockRoomList":        this.domain.assetTypeStockRoomList || [],
            "selectedAssetTypeStockRoomRel": [],
            "appliesToGt":                   false
        };
    }

    defaultUiFields() {
        this.selectionView = [
            {
                "id":                "assetTypeStockRoomComb",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "APPLIES_TO_STOCK_ROOM_ASSET_TYPE_COMBBINATIONS_COLON",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":        this.gtDataSource,
                "dropdownSelection": "assetTypeStockRoomList",
                "bindValue":         "selectedAssetTypeStockRoomRel",
                "allOpenEvent":      this.allOpenAssetTypeStockRoom,
                "clearEvent":        this.clearAssetTypeStockRoom,
                "appliesToModule":   "appliesToGt"
            },
        ];
    }

    allOpenAssetTypeStockRoom(self, id) {
        if (id == "assetTypeStockRoomComb") {
            self.gtDataSource.selectedAssetTypeStockRoomRel = self.gtDataSource.assetTypeStockRoomList;
            self.valueChanged();
        }
    }

    clearAssetTypeStockRoom(self, id) {
        if (id == "assetTypeStockRoomComb") {
            self.gtDataSource.selectedAssetTypeStockRoomRel = [];
            self.valueChanged();
        }
    }

    getModulesToCheckModSpecificMotd() {
        return [ "AM",
            "CH",
            "CA",
            "DM",
            "GT",
            "IP",
            "NC",
            "RI",
            "SN",
            "SFE",
            "SPC",
            "SR",
            "TM",
            "APQ",
            "RSK",
            "FME"
        ];
    }

    getAppliesToModuleProperties() {
        return {
            "AC": {
                "propertyName": "appliesToAc",
                "enabled":      true,
            },
            "AM": {
                "propertyName": "appliesToAm",
                "enabled":      true,
            },
            "CA": {
                "propertyName": "appliesToCa",
                "enabled":      true,
            },
            "CH": {
                "propertyName": "appliesToCh",
                "enabled":      true,
            },
            "DM": {
                "propertyName": "appliesToDm",
                "enabled":      true,
            },
            "GT": {
                "propertyName": "appliesToGt",
                "enabled":      true,
            },
            "IP": {
                "propertyName": "appliesToIp",
                "enabled":      true,
            },
            "NC": {
                "propertyName": "appliesToNc",
                "enabled":      true,
            },
            "RI": {
                "propertyName": "appliesToRi",
                "enabled":      true,
            },
            "SN": {
                "propertyName": "appliesToSn",
                "enabled":      true,
            },
            "SPC": {
                "propertyName": "appliesToSpc",
                "enabled":      true,
            },
            "SR": {
                "propertyName": "appliesToSr",
                "enabled":      true,
            },
            "TM": {
                "propertyName": "appliesToTm",
                "enabled":      true,
            },
            "SFE": {
                "propertyName": "appliesToSfe",
                "enabled":      true,
            },
            "APQ": {
                "propertyName": "gMotdExt.appliesToApq",
                "enabled":      true,
            },
            "RSK": {
                "propertyName": "gMotdExt.appliesToRsk",
                "enabled":      true,
            },
            "FME": {
                "propertyName": "gMotdExt.appliesToFme",
                "enabled":      true,
            },
            "CM": {
                "propertyName": "gMotdExt.appliesToCm",
                "enabled":      true,
            },
        };
    }

    populateAppliesToModuleEnabled() {
        let promises = [];
        this.modulesToCheckModSpecificMotd
            .forEach(module => {
                let promise = this.motdDetailService
                    .checkModSpecificMotdByModule(this.userData.loginId, this.userData.businessUnit, module, this.userData.securityGroups)
                    .then(({ message, modSpecificMotd }) => {
                        if (message) {
                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            $log.info("Error loading pwadmin for module: " + module);
                        } else {
                            this.appliesToModuleProperties[module].enabled = modSpecificMotd;
                        }
                    }).catch(ex => {
                        console.log("while loading pwadmin: " + module), $log.error(ex);
                    });
                promises.push(promise);
            });
        Promise.all(promises)
            .then(() => this.changeRecordTo(this.domain.selectedRow));
    }

    changeRecordTo(record) {
        this.timeout(() => {
            if (this.objectIsEmpty(record)) {
                record = {};
            }
            record.expireDate = this.frmtDateToDate(record.expireDate);
            this.record = angular.copy(record);
            this.record.isScreenReadOnly = this.record.businessUnit != this.userData.businessUnit || this.domain.readOnly || this.isDisabled();
            this.loadMotdMemo(this.record.motdMtsn);
            this.recordIsReadOnly = (this.record.appliesToGt == "T" || this.record.appliesToGt == true) && !this.appliesToModuleProperties.GT.enabled;
            this.gtDataSource.appliesToGt = this.record.appliesToGt == "T" || this.record.appliesToGt == true;
            this.initializeAttachmentBar();
            this.prepareCheckUncheckBtn();
            this.getSelectedAssetTypeStockRoomDetails();
        }, 0);
    }

    prepareCheckUncheckBtn() {
        let isNoModuleSelected = true;
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                isNoModuleSelected = isNoModuleSelected && !lodash.get(this.record, property.propertyName, false);
            }
        });
        this.domain.hideCheckAllBtn = !isNoModuleSelected;
    }

    getSelectedAssetTypeStockRoomDetails() {
        this.gtDataSource.selectedAssetTypeStockRoomRel = [];
        let appliesToGtStockRooms = this.record.gMotdExt.appliesToGtStockRooms;
        if (this.domain.gtAccessList.length == 0 || this.isNullOrEmptyString(appliesToGtStockRooms)) {
            return;
        }
        let acGtsnList = appliesToGtStockRooms.split(',');
        acGtsnList.forEach(acGtsn => {
            let rowIndex = this.domain.gtAccessList.findIndex(item => item.acGtsn == acGtsn);
            if (rowIndex > -1) {
                let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(this.domain.gtAccessList[rowIndex]);
                this.gtDataSource.selectedAssetTypeStockRoomRel.push(assetTypeStockRoomDesc);
            }
        });
    }

    appliesToValueChanged(module) {
        if (module == 'GT') {
            this.gtDataSource.appliesToGt = this.record.appliesToGt == true;
            if (this.gtDataSource.appliesToGt == false) {
                this.clearAssetTypeStockRoom(this, "assetTypeStockRoomComb");
            } else {
                this.allOpenAssetTypeStockRoom(this, "assetTypeStockRoomComb");
            }
        }
        this.prepareCheckUncheckBtn();
        this.valueChanged();
    }

    valueChanged() {
        this.recordIsEdited();
    }

    motdTextUpdated() {
        this.record.commentsUpdated = true;
        this.valueChanged();
    }

    initializeAttachmentBar() {
        this.motdAttachmentSettings = {
            "isViewOnly":          this.record.businessUnit != this.userData.businessUnit || this.domain.readOnly || this.recordIsReadOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.record.attachmentGrp,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };
        this.setupAttachBars(this.motdAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.motdAttachmentSettings ];
    }

    saveMotdAttachment(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    saveData() {
        if (!this.validateGtStockRoomSelection()) {
            let message = this.getVariMessage("SELECT_ONE_OR_MORE_STOCK_ROOM_ASSET_TYPE_COMB");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {
            "motd": {
                ...this.record,
                "readEveryLogin":  this.record.readEveryLogin == true ? 'T' : 'F',
                "expireDate":      this.record.expireDate,
                "appliesToAc":     this.record.appliesToAc == true ? 'T' : 'F',
                "appliesToCa":     this.record.appliesToCa == true ? 'T' : 'F',
                "appliesToGt":     this.record.appliesToGt == true ? 'T' : 'F',
                "appliesToIp":     this.record.appliesToIp == true ? 'T' : 'F',
                "appliesToNc":     this.record.appliesToNc == true ? 'T' : 'F',
                "appliesToRi":     this.record.appliesToRi == true ? 'T' : 'F',
                "appliesToSn":     this.record.appliesToSn == true ? 'T' : 'F',
                "appliesToSpc":    this.record.appliesToSpc == true ? 'T' : 'F',
                "appliesToSr":     this.record.appliesToSr == true ? 'T' : 'F',
                "appliesToAm":     this.record.appliesToAm == true ? 'T' : 'F',
                "appliesToCh":     this.record.appliesToCh == true ? 'T' : 'F',
                "appliesToTm":     this.record.appliesToTm == true ? 'T' : 'F',
                "appliesToDm":     this.record.appliesToDm == true ? 'T' : 'F',
                "appliesToDmv":    this.record.appliesToDmv == true ? 'T' : 'F',
                "appliesToSpr":    this.record.appliesToSpr == true ? 'T' : 'F',
                "appliesToSfe":    this.record.appliesToSfe == true ? 'T' : 'F',
                "dmvUnrestricted": this.record.dmvUnrestricted == true ? 'T' : 'F',
                "gMotdExt":        this.getParamForExtensionToSave(this.record, this.gtDataSource)
            }
        };
        delete params.motd.expireDateValue;
        params.motd.expireDate = this.dateToFrmtDate(params.motd.expireDate);
        this.motdDetailService.saveOrUpdateMotd(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.motd) {
                let motd = data.motd;
                //motd.expireDateValue = this.dateToFrmtDate(motd.expireDate);
                motd.expireDate = this.frmtDateToDate(motd.expireDate);
                motd.readEveryLogin = motd.readEveryLogin == 'T' ? true : false;
                motd.appliesToAc = motd.appliesToAc == 'T' ? true : false;
                motd.appliesToCa = motd.appliesToCa == 'T' ? true : false;
                motd.appliesToGt = motd.appliesToGt == 'T' ? true : false;
                motd.appliesToIp = motd.appliesToIp == 'T' ? true : false;
                motd.appliesToNc = motd.appliesToNc == 'T' ? true : false;
                motd.appliesToRi = motd.appliesToRi == 'T' ? true : false;
                motd.appliesToSn = motd.appliesToSn == 'T' ? true : false;
                motd.appliesToSpc = motd.appliesToSpc == 'T' ? true : false;
                motd.appliesToSr = motd.appliesToSr == 'T' ? true : false;
                motd.appliesToAm = motd.appliesToAm == 'T' ? true : false;
                motd.appliesToCh = motd.appliesToCh == 'T' ? true : false;
                motd.appliesToTm = motd.appliesToTm == 'T' ? true : false;
                motd.appliesToDm = motd.appliesToDm == 'T' ? true : false;
                motd.appliesToSpr = motd.appliesToSpr == 'T' ? true : false;
                motd.appliesToSfe = motd.appliesToSfe == 'T' ? true : false;
                motd.dmvUnrestricted = motd.dmvUnrestricted == 'T' ? true : false;
                motd.appliesToDmv = motd.appliesToDmv == 'T' ? true : false;
                this.processResponseExtensionForUI(motd);
                let index = this.domain.originalGridData.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                }

                index = this.domain.currentMotdGridResults.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.currentMotdGridResults[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                    this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
                }

                this.domain.selectedRow = motd;
                this.changeRecordTo(this.domain.selectedRow);
                this.clearDomainFlags();
            }
        });
    }

    validateGtStockRoomSelection() {
        let valid = true;
        if (this.record.appliesToGt && lodash.get(this, "gtDataSource.selectedAssetTypeStockRoomRel", []).length == 0) {
            valid = false;
        }
        return valid;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.motd.motddetail") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    popMotd() {
        this.motdPopUpLoaded = true;
        let popupList = [];
        popupList.push(this.record);
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#popMotdModal').modal('show');
            popTheMotdPopUp(this, popupList);
        }, 0);
    }

    loadMotdMemo(motdData) {
        if (motdData) {
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getMemoText( motdTextParams )
                .then( data => {
                    this.record.motdCommentText = data.data.text;
                } );
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.motdTextUpdated();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.record.motdCommentText',
            "readOnly": 'vm.record.isScreenReadOnly || vm.recordIsReadOnly',
            "disabled": 'vm.record.isScreenReadOnly'
        };
        return editorConfig;
    }

    checkAll() {
        let isAppliesToGtPreviouslyChecked = this.record.appliesToGt ? true : false;
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                lodash.set(this.record, property.propertyName, true);
            }
        });
        if (!isAppliesToGtPreviouslyChecked && this.record.appliesToGt) {
            this.appliesToValueChanged("GT");
        }
        this.domain.hideCheckAllBtn = true;
        this.valueChanged();
        //this.record.appliesToSpr = true;
    }

    uncheckAll() {
        lodash.forEach(this.appliesToModuleProperties, (property) => {
            if (property.enabled) {
                lodash.set(this.record, property.propertyName, false);
            }
        });
        this.appliesToValueChanged("GT");
        this.domain.hideCheckAllBtn = false;
        this.valueChanged();
        //this.record.appliesToSpr = false;
    }

    isDisabled() {
        let result = false;
        lodash.forEach (this.appliesToModuleProperties, (property) => {
            if (!property.enabled  && this.record && this.record[property.propertyName]) {
                result = true;
                return;
            }
        });
        return result;
    }
}

export default MotdDetailController;
