// LINT_TAG 77D44FA639EF7151C5B721603C4B863B18F2B52CF9D883351A83CDCC7833A4C1
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartFamilyFindForm } from '../../../common/partFamilyFindForm/partFamilyFindForm.controller';

class CustomerMasterPartNumberController extends CustomerMasterController {
    constructor(customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterPartNumber', customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.customerMasterPartNumberService = customerMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.cancelling = false;

        this.aaa = 'flag for init';

        this.accessType = this.userData.menuAccessMap.MDtsGCustPartRel964.accessType;
        this.dataEdited = false;
        this.partNumberDataObj = {};
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        this.setScreenData();

        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.dataEdited) {
                event.preventDefault();
                let message = self.vari[0].SAVE_DATA_WARNING;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterPartNumber tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    partFamChanged() {
        this.dataChanged();
        if (this.dispData.partFamily) {
            this.dispData.startingSerialNumber = '';
            this.dispData.endingSerialNumber = '';
            this.dispData.lastSerialNumberUsed = '';
            this.dispData.patternNumber = '';
            this.dispData.serRo = true;
            this.checkPartFamily();
        } else {
            this.dispData.serRo = this.dispData.ro || false;
        }
    }

    autoGenChanged() {
        this.dataChanged();
        if (this.dispData.autoGenSerialNumber == 'O' || this.dispData.autoGenSerialNumber == 'R') {
            this.dispData.autoAssignSerial = 'F';
        } else if (this.dispData.autoGenSerialNumber == 'I') {
            this.dispData.autoAssignSerial = 'T';
        }
    }

    dataChanged() {
        this.dataEdited = true;
    }

    dispCustPartInfo(data) {
        angular.element('#custPartSerialForm').modal('show');
        this.dispData = angular.copy(data);
        if (this.dispData.businessUnit === this.userData.businessUnit) {
            this.dispData.ro = this.accessType != 'E';
        } else {
            this.dispData.ro = true;
        }
        this.dispData.serRo = (this.dispData.ro || this.dispData.partFamily);
        this.dispData.customerName = this.domain.currentSelectedRecord.customerName;
        this.timeout(() => {
            this.scope.$apply();
        }, 0);
        if (!this.dispData.ro) {
            if (!this.curPart || this.curPart.partNumber != this.dispData.partNumber) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "partNumber":   this.dispData.partNumber
                };
                let promise = this.getPart(params);
                promise.then( data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#custPartNum' ).focus();
                        });
                    } else if (!data.itemMaster) {
                        let message = this.vari[0].INVALID_PN;
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#custPartNum' ).focus();
                        });
                    } else {
                        this.curPart = data.itemMaster;
                    }
                });
            }
        }
    }

    setScreenData() {
        if (this.domain.selectedCustomerPartRel) {
            this.selectedPartNumberIndex = 0;
            this.selectedPartNumber = this.domain.selectedCustomerPartRel[this.selectedPartNumberIndex];
            this.partNumberDataObj = this.domain.selectedCustomerPartRel;
        } else {
            this.partNumberDataObj = {};
        }
        this.dataEdited = false;
        this.screenViewOnly = this.accessType != 'E' || this.domain.viewOnly || (this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit)));
    }

    checkPart() {
        if (!this.dispData.partNumber || this.cancelling) {
            return;
        }
        this.dispData.partNumber = this.dispData.partNumber.toUpperCase();
        if (!this.curPart || this.curPart.partNumber != this.dispData.partNumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.dispData.partNumber
            };
            let promise = this.getPart(params);
            promise.then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#custPartNum' ).focus();
                    });
                } else if (!data.itemMaster) {
                    let message = this.vari[0].INVALID_PN;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#custPartNum' ).focus();
                    });
                } else {
                    this.curPart = data.itemMaster;
                    this.dispData.partDesc = this.curPart.partDesc;
                    this.dispData.pTraceBySerialNumber = this.curPart.traceBySerialNumber;
                    this.dispData.pPromptCustSnInfo = this.curPart.prompCustSnInfo;
                    this.dispData.pAutoGenSerialNumber = this.curPart.autoGenSerialNumber;
                    this.dispData.pSerialNumberUniqueness = this.curPart.serialNumberUniqueness;
                    this.dispData.pStartingSerialNumber = this.curPart.startingSerialNumber;
                    this.dispData.pLastSerialNumberUsed = this.curPart.lastSerialNumberUsed;
                    this.dispData.pEndingSerialNumber = this.curPart.endingSerialNumber;
                    this.dispData.pPartFamily = this.curPart.partFamily;
                    this.dispData.pPatternNumber = this.curPart.patternNumber;
                }
            });
        }
    }

    checkPartFamily() {
        $log.info("curFamily: ", this.curFamily);
        if (this.dispData.partFamily && (!this.curFamily || this.curFamily.partFamily != this.dispData.partFamily) ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.dispData.partFamily
            };
            let promise = this.getPart(params);
            promise.then( data => {
                $log.info("checkPartFamily: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#partFam' ).focus();
                    });
                } else if (!data.itemMaster) {
                    this.messageDialogBoxService.show("ENTER_VALID_PART_FAMILY", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#partFam' ).focus();
                    });
                } else {
                    this.curFamily = data.itemMaster;
                }
            });
        }
    }

    getPart(params) {
        return this.customerMasterPartNumberService.getItemMaster(params);
    }

    addPartNumber() {
        this.dispData = {};
        this.dispData.businessUnit = this.userData.businessUnit;
        this.dispData.customerNumber = this.domain.currentSelectedRecord.customerNumber;
        this.dispData.customerName = this.domain.currentSelectedRecord.customerName;
        this.dispData.autoAssignSerial = 'F';
        this.dispData.autoGenSerialNumber = 'O';
        this.dispData.serialNumberUniqueness = 'P';
        this.dispData.gCustomerPartsPk = 0;
        this.dataEdited = false;
        this.dispData.ro = (this.accessType != 'E');
        setTimeout(() => {
            angular.element('#custPartSerialForm').modal('show');
        }, 0);
    }

    savePartNumberRel() {
        if (this.dispData.partNumber) {
            this.dispData.partNumber = this.dispData.partNumber.toUpperCase();
        }
        let params = {
            "partNumberRel": this.dispData
        };
        let self = this;
        this.customerMasterPartNumberService.saveUpdateCustomerPartRel(params).then(data => {
            $log.info("saveUpdateCustomerPartRel result: ", data);
            if (data.message) {
                let warningMessage = data.message;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.selectedCustomerPartRel =  data.customerPartNumberRel;
                this.setScreenData();
            }
        });
    }

    deletePartNumber() {
        let message = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "gcustomerPartsPk": this.selectedPartNumber.gcustomerPartsPk,
            "customerNumber":   this.selectedPartNumber.customerNumber,
            "businessUnit":     this.selectedPartNumber.businessUnit
        };
        this.dataService.deleteCustomerPartRel(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#customerPartRelWarningModal').modal('show');
            } else {
                this.partNumberDataObj.splice(this.selectedPartNumberIndex, 1);
                if (this.partNumberDataObj.length > 0) {
                    if (this.selectedPartNumberIndex == 0) {
                        this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
                    } else {
                        this.selectedPartNumberIndex--;
                        this.newRec = this.selectedPartNumberIndex;
                        this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedPartNumber, false);
                }
                this.domain.selectedCustomerPartRel =  result.data.customerPartNumberRel;
                this.partNumberDataObj = this.domain.selectedCustomerPartRel;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    custPartSerialClickSave() {
        $log.info("custPartSerialClickSave: ", this.dispData);
        //validate
        if (!this.dispData.partNumber) {
            let message = this.vari[0].PART_NUMBER_REQUIRED;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $( '#custPartNum' ).focus();
            });
            return;
        }
        if (this.dispData.autoGenSerialNumber != 'O') {
            if (!(this.dispData.partFamily || this.dispData.startingSerialNumber)) {
                let warningMessage = this.vari[0].ENTER_START_CUST_SN;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $( '#startSer' ).focus();
                });
                return;
            }
            if (!(this.dispData.partFamily || this.dispData.patternNumber)) {
                let warningMessage = this.vari[0].ENTER_SN_FORMAT;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $( '#patFormat' ).focus();
                });
                return;
            }
            if (this.dispData.partFamily) {
                if (this.curFamily && this.curFamily.partFamily == this.dispData.partFamily) {
                    this.doSave();
                } else {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "partNumber":   this.dispData.partFamily
                    };
                    let promise = this.getPart(params);
                    promise.then( data => {
                        if (data.message) {
                            let message = this.vari[0].ENTER_VALID_PART_FAMILY;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                // after OK actions
                                $( '#partFam' ).focus();
                            });
                        } else {
                            // valid -> save
                            this.curFamily = data.itemMaster;
                            this.doSave();
                        }
                    });
                }
            } else {
                // not part family, do other validations
                if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && this.curPart.allowSnSpecialChars != 'T' ) {
                    // check against forbidden characters
                    $log.info("special characters: ", this.userData.businessUnitObj.specialCharacters);
                    let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
                    if ( regExp.test( this.dispData.patternNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            $( '#patFormat' ).focus();
                        });
                        return;
                    }
                    if ( regExp.test( this.dispData.startingSerialNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            $( '#startSer' ).focus();
                        });
                        return;
                    }
                    if ( this.dispData.endingSerialNumber && regExp.test( this.dispData.endingSerialNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#endSer' ).focus();
                        });
                        return;
                    }
                    if ( this.dispData.lastSerialNumberUsed && regExp.test( this.dispData.lastSerialNumberUsed ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#lastSer' ).focus();
                        });
                        return;
                    }
                } // end of special char check
                let promarr = [];
                if (this.dispData.patternNumber) {
                    // start ser
                    let params1 = {
                        "startingSerial": this.dispData.startingSerialNumber,
                        "serialPattern":  this.dispData.patternNumber
                    };
                    let p1 = this.customerMasterPartNumberService.getValidateSerialPattern(params1).then(data =>{
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            p1.reject();
                        } else if (data.messageText) {
                            this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                $( '#startSer' ).focus();
                            });
                            p1.reject();
                        }
                    });
                    promarr.push(p1);

                    // end ser
                    if (this.dispData.endingSerialNumber) {
                        let params2 = {
                            "startingSerial": this.dispData.endingSerialNumber,
                            "serialPattern":  this.dispData.patternNumber
                        };
                        let p2 = this.customerMasterPartNumberService.getValidateSerialPattern(params2).then(data =>{
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                p2.reject();
                            } else if (data.messageText) {
                                this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                    $( '#endSer' ).focus();
                                });
                                p2.reject();
                            }
                        });
                        promarr.push(p2);
                    }

                    // last ser
                    if (this.dispData.lastSerialNumberUsed) {
                        let params3 = {
                            "startingSerial": this.dispData.lastSerialNumberUsed,
                            "serialPattern":  this.dispData.patternNumber
                        };
                        let p3 = this.customerMasterPartNumberService.getValidateSerialPattern(params3).then(data =>{
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                p3.reject();
                            } else if (data.messageText) {
                                this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                    $( '#endSer' ).focus();
                                });
                                p3.reject();
                            }
                        });
                        promarr.push(p3);
                    }
                    Promise.all(promarr).then( () => {
                        this.doSave();
                    });
                }
            } // end of not part family checks
        } else {
            this.doSave();
        }
    }

    doSave() {
        this.savePartNumberRel();
        angular.element('#custPartSerialForm').modal('hide');
    }

    regexFromCommaList(str) {
        let slist = str.split(",");
        let pat = "";
        for (let i = 0; i < slist.length; i++) {
            let t = "";
            slist[i] = slist[i].trim();
            switch (slist[i]) {
                case '$':
                case '*':
                case '.':
                case '+':
                case '^':
                case '?':
                case '|':
                case '\\':
                case '(':
                case ')':
                case '/':
                    t = '\\' + slist[i];
                    break;
                default:
                    t = slist[i];
                    break;
            }
            pat = (pat ? pat + '|' : '') + t;
        }
        let reg = new RegExp(pat);
        return reg;
    }

    setCancelling() {
        this.cancelling = true;
    }

    custPartSerialClickCancel() {
        angular.element('#custPartSerialForm').modal('hide');
        this.dataEdited = false;
        this.curPart = {};
        this.dispData = {};
        this.cancelling = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getListGridColumns(self);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(self.gridListContainer);
            let lastSelectedRow = self.selectedPartNumber;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                self.changeSelectedRow();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.changeSelectedRow();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.dispCustPartInfo(e.data);
                } else {
                    self.selectedPartNumber = e.data;
                    self.selectedPartNumberIndex = e.dataIndex;
                    this.changeSelectedRow();
                }
            }
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.datafield === 'serEditButton') {
        //             col.cellTemplate = (container, options) => {
        //                 container.append(self.$compile(`<i class="fa fa-pencil-square-o" ng-click="vm.dispCustPartInfo(${options.row})"></i>`)(self.scope));
        //             };
        //         }
        //     });
        // };

        return gridConfig;
    }

    getListGridColumns(self) {
        let lang = self.vari[0];
        let columns = [
            {
                "id":           'businessUnit1',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "id":           'partNumber1',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "id":           'partDesc1',
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang.PART_DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "id":                 'pTraceBySerialNumber1',
                "alignment":          'center',
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "allowEditing":       false,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.pTraceBySerialNumber == 'T' || data.pTraceBySerialNumber == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "id":                 'autoAssignSerial1',
                "alignment":          'center',
                "caption":            lang.AUTO_ASSIGN_CUST_SN,
                "allowEditing":       false,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoAssignSerial == 'T' || data.autoAssignSerial == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "id":           'serEditButton',
                "alignment":    'center',
                "caption":      lang.SERIAL_NUMBER_CONTROL,
                "allowEditing": false,
                "dataField":    'serEditButton',
                "cellTemplate": (container, options) => {
                    $('<a/>').addClass('dx-link').text(self.vari[0].EDIT).on('dxclick', function () {
                        self.dispCustPartInfo(options.data);
                    }).appendTo(container);
                }
            }
            // {
            //     "id":        'buttons',
            //     "alignment": 'center',
            //     "type":      'buttons',
            //     "caption":   lang.SERIAL_NUMBER_CONTROL,
            //     "dataField": 'buttons',
            //     "buttons":   [ {
            //         "icon":    '<i class="fa fa-pencil-square-o"></i>',
            //         "onClick": function(e) {
            //             self.dispCustPartInfo(e.row.data);
            //         }
            //     } ]
            // }
        ];
        return columns;
    }

    //navigation
    prevPartRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1 && this.selectedPartNumberIndex > 0) {
            this.selectedPartNumberIndex--;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
            this.changeSelectedRow();
        }
    }

    nextPartRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1 && this.selectedPartNumberIndex < this.partNumberDataObj.length - 1) {
            this.selectedPartNumberIndex++;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
            this.changeSelectedRow();
        }
    }

    firstPartRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1) {
            this.selectedPartNumberIndex = 0;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
            this.changeSelectedRow();
        }
    }

    lastPartRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1) {
            this.selectedPartNumberIndex = this.partNumberDataObj.length - 1;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
            this.changeSelectedRow();
        }
    }

    allowPrevPart() {
        let result = (this.selectedPartNumberIndex > 0 ? true : false);
        return result;
    }

    allowNextPart() {
        let result = false;
        if (this.partNumberDataObj) {
            result = (this.selectedPartNumberIndex < (this.partNumberDataObj.length - 1) ? true : false);
        }
        return result;
    }

    setParamOnError() {
        this.dataEdited = true;
        this.relationNewRecord = true;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.selectedPartNumber, false);
    }

    findPart() {
        openPartNumberFindForm(this, true); // true for single select
    }

    partNumberFindFormGridClickOK(rows) {
        $log.info("partNumberFindFormGridClickOK: ", rows);
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.curPart = rows[0];
        this.dispData.partNumber = this.curPart.partNumber;
        this.dispData.partDesc = this.curPart.partDesc;
        this.dispData.pTraceBySerialNumber = this.curPart.traceBySerialNumber;
        this.dispData.pPromptCustSnInfo = this.curPart.prompCustSnInfo;
        this.dispData.pAutoGenSerialNumber = this.curPart.autoGenSerialNumber;
        this.dispData.pSerialNumberUniqueness = this.curPart.serialNumberUniqueness;
        this.dispData.pStartingSerialNumber = this.curPart.startingSerialNumber;
        this.dispData.pLastSerialNumberUsed = this.curPart.lastSerialNumberUsed;
        this.dispData.pEndingSerialNumber = this.curPart.endingSerialNumber;
        this.dispData.pPartFamily = this.curPart.partFamily;
        this.dispData.pPatternNumber = this.curPart.patternNumber;
    }

    findPartFamily() {
        $log.info("findPartFamily");
        angular.element('#partFamilyQuery').modal('show');
        openPartFamilyFindForm(this);
    }

    partFamilyFindFormGridClickOK(rows) {
        angular.element('#partFamilyQuery').modal('hide');
        this.curFamily = rows[0];
        this.dispData.partFamily = rows[0].partFamily;
        this.partFamChanged();
    }

    isDeleteDisable() {
        return (this.dataEdited === true  || this.screenViewOnly || this.domain.selectedCustomerPartRel.length === 0
            || this.selectedPartNumber.origBusinessUnit !== this.userData.businessUnit);
    }
}

export default CustomerMasterPartNumberController;
