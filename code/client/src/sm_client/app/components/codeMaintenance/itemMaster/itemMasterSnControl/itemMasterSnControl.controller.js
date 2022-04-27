// LINT_TAG 9EE566B396B25218D94FE4774619A4266AA5FBFECC31F280CF85164C7323ED3D
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterSnControl extends ItemMasterController {
    constructor ( itemMasterSnControlService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'itemMasterSnControl', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterSnControlService = itemMasterSnControlService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.findFormLoaded = {};

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterSnControl tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainItemMasterObjectOnTabChange();
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.handleSavingErrors(arg);
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;
        // this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    updateDomainItemMasterObjectOnTabChange () {
        if ( this.itemMasterRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    snUniquenessControlChanged() {
        if (this.itemMasterRecord.serialNumberUniqueness != "F") {
            this.itemMasterRecord.partFamily = "";
        }
    }

    promptCustSnInforChanged() {
        if (this.itemMasterRecord.promptCustSnInfo == "F") {
            this.itemMasterRecord.allowQtyGreaterThanOne = 'F';
        }
    }

    lowerLevelConfigChanged() {
        if (this.itemMasterRecord.allowDupLlForAQty == "F") {
            this.itemMasterRecord.allowDupLlForQty = null;
        }
    }

    openPartFind () {
        if (this.isScreenReadOnly || this.itemMasterRecord.serialNumberUniqueness != 'F') {
            return;
        }
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber && rowData[0].partNumber == this.itemMasterRecord.partNumber) {
            this.itemMasterRecord.partFamily = rowData[0].partNumber;
            this.itemMasterRecord.patternNumber = rowData[0].patternNumber;
            this.itemMasterRecord.startingSerialNumber = rowData[0].startingSerialNumber;
            this.itemMasterRecord.endingSerialNumber = rowData[0].endingSerialNumber;
            this.itemMasterRecord.lastSerialNumberUsed = rowData[0].lastSerialNumberUsed;
            this.dataChanged();
        } else {
            if (rowData && rowData[0].partNumber && rowData[0].startingSerialNumber != "") {
                this.itemMasterRecord.partFamily = rowData[0].partNumber;
                this.itemMasterRecord.patternNumber = rowData[0].patternNumber;
                this.itemMasterRecord.startingSerialNumber = "";
                this.itemMasterRecord.lastSerialNumberUsed = "";
                this.itemMasterRecord.endingSerialNumber = "";
                this.dataChanged();
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_PART_FAMILY;
                angular.element( '#warningMessSnControl' ).modal( 'show' );
                this.clickOk = function() {
                    setTimeout( function () {
                        $("#partFamily").focus();
                    }, 300 );
                };
            }
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    handleSavingErrors(arg) {
        if (arg) {
            if (arg.includes("PART_FAMILY")) {
                setTimeout( function () {
                    $("#partFamily").focus();
                }, 300 );
            } else if (arg.includes("SERIAL_NUMBER_PATTERN")) {
                setTimeout( function () {
                    $("#snPattern").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_FIRST_SN") || arg.includes("START_SN") || arg == "ENTER_VALID_SERIAL_NUMBER" || arg == "ENTER_VALID_STARTING_SERIAL_NUMBER") {
                setTimeout( function () {
                    $("#startSn").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_LAST_SN") || arg.includes("LAST_SN")) {
                setTimeout( function () {
                    $("#lastSn").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_END_SN") || arg.includes("END_SN")) {
                setTimeout( function () {
                    $("#endSn").focus();
                }, 300 );
            }
        }
    }

    validateSnWithSnPattern(serialNumber, fieldId) {
        if (serialNumber && fieldId && this.itemMasterRecord.patternNumber) {
            this.fieldId = fieldId;
            let params = {
                "startingSerial": serialNumber,
                "serialPattern":  this.itemMasterRecord.patternNumber
            };
            this.itemMasterSnControlService.getValidateSerialPattern(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessSnControl' ).modal( 'show' );
                    this.clickOk = null;
                } else if (data.messageText) {
                    this.warningMessage = this.vari[0][data.messageText];
                    angular.element( '#warningMessSnControl' ).modal( 'show' );
                    let self = this;
                    this.clickOk = function() {
                        setTimeout( () => {
                            $("#" + self.fieldId).focus();
                        }, 300 );
                    };
                }
            });
        }
    }

    validatePnFamily() {
        if (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == "F") {
            let params = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partFamily
            };
            this.dataService.validatePartNum(params).then(data =>{
                if (!data.data.isValidPartNumber) {
                    this.warningMessage = this.vari[0].ENTER_VALID_PART_FAMILY;
                    angular.element( '#warningMessSnControl' ).modal( 'show' );
                    this.clickOk = function() {
                        setTimeout( function () {
                            $("#partFamily").focus();
                        }, 300 );
                    };
                } else {
                    if (this.itemMasterRecord.serialNumberUniqueness == "F" && this.itemMasterRecord.partFamily && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily)) {
                        if (data.data.gItemMaster.startingSerialNumber != "") {
                            this.itemMasterRecord.startingSerialNumber = "";
                            this.itemMasterRecord.lastSerialNumberUsed = "";
                            this.itemMasterRecord.endingSerialNumber = "";
                            this.itemMasterRecord.patternNumber = data.data.gItemMaster.patternNumber;
                        } else {
                            this.warningMessage = this.vari[0].ENTER_VALID_PART_FAMILY;
                            angular.element( '#warningMessSnControl' ).modal( 'show' );
                            this.clickOk = function() {
                                setTimeout( function () {
                                    $("#partFamily").focus();
                                }, 300 );
                            };
                        }
                    } else if (this.itemMasterRecord.serialNumberUniqueness == "F" && this.itemMasterRecord.partFamily && (this.itemMasterRecord.partNumber == this.itemMasterRecord.partFamily)) {
                        this.itemMasterRecord.patternNumber = data.data.gItemMaster.patternNumber;
                        this.itemMasterRecord.startingSerialNumber = data.data.gItemMaster.startingSerialNumber;
                        this.itemMasterRecord.endingSerialNumber = data.data.gItemMaster.endingSerialNumber;
                        this.itemMasterRecord.lastSerialNumberUsed = data.data.gItemMaster.lastSerialNumberUsed;
                    }
                }
            });
        }
    }

    disableForPartFamily() {
        return (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == 'F' && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily));
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMessSnControl' ).modal( 'show' );
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    autoAssignToggle() {
        if (this.itemMasterRecord.autoGenSnWorkOrder == 'T') {
            this.itemMasterRecord.patternNumber = '';
            this.itemMasterRecord.allowSnSpecialChars = 'T';
        }
    }
}

export default ItemMasterSnControl;
