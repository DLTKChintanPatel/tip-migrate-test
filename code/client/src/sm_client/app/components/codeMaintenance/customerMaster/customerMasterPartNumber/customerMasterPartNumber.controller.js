// LINT_TAG 87240ADB11F61C903676D6F6BF94A1B3C91C08815622E58F4B8D39319D1FB217
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice) {
        super(customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.customerMasterPartNumberService = customerMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberDataEdited = false;
        this.partNumberDataObj = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        this.setScreenData();
        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.partNumberDataEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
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

    setScreenData() {
        if (this.domain.selectedCustomerPartRel) {
            this.selectedPartNumberIndex = 0;
            this.selectedPartNumber = this.domain.selectedCustomerPartRel[this.selectedPartNumberIndex];
            this.partNumberDataObj = this.domain.selectedCustomerPartRel;
        } else {
            this.partNumberDataObj = {};
        }
        this.partNumberDataEdited = false;
        this.partNumberNewRecord = false;
    }
    
    
    addPartNumber() {
        this.partNumberDataEdited = true;
        this.partNumberNewRecord = true;
        let params = {
            businessUnit: this.userData.businessUnit,
            gCustomerPartsPk: 0
        }
        this.partNumberDataObj.push(params);
        this.selectedPartNumberIndex = this.partNumberDataObj.length - 1;
        this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
        this.newRec = this.selectedPartNumberIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedPartNumberIndex);
    }

    rowCancelChanges() {
        if (this.partNumberNewRecord == true) {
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
        } else {
            this.selectedPartNumber = this.selectedPartNumberCopy;
            this.partNumberDataObj[this.selectedPartNumberIndex] = this.selectedPartNumberCopy;
        }

        this.partNumberDataEdited = false;
        this.partNumberNewRecord = false;
    }

    savePartNumber() {
        let data = [];
        let param = {
            "gCustomerPartsPk": 0,
            "partNumber": this.selectedPartNumber.partNumber ? this.selectedPartNumber.partNumber.toUpperCase() : null,
            "businessUnit": this.selectedPartNumber.businessUnit
        };
        data.push(param);
        this.savePartNumberRel(data);
    }

    savePartNumberRel(data) {
        this.partNumberDataEdited = false;
        this.partNumberNewRecord = false;
        this.newRec = this.selectedPartNumberIndex;

        let params = {
            "gCustomerPartsRel": []
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].partNumber){
                var exists = false;
                for (var j = 0; j < this.partNumberDataObj.length; j++) {
                    exists = false;
    
                    if (this.gridDataCopyBeforeInserting[j].partNumber && (this.gridDataCopyBeforeInserting[j].partNumber == data[i].partNumber)) {
                        exists = true;
                        break;
                    }
    
                }
                if (!exists) {
                    var ContractLocationRel = {
                        "gCustomerPartsPk": 0,
                        "customerNumber": this.domain.currentSelectedRecord.customerNumber,
                        "partNumber": data[i].partNumber,
                        "businessUnit": data[i].businessUnit
                    };
                    params.gCustomerPartsRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gCustomerPartsPk ? this.oldRecord.gCustomerPartsPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PART_NUMBER_REL_EXIST;
                    angular.element('#customerPartRelWarningModal').modal('show');
                    this.setParamOnError();
                }

            }else{
                this.warningMessage = this.vari[0].ENTER_VALID_PART_NUMBER;
                angular.element('#customerPartRelWarningModal').modal('show');
                var exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveUpdateCustomerPartRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_PART_NUMBER") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PART_NUMBER;
                        angular.element('#customerPartRelWarningModal').modal('show');
                        if (this.oldRecord.gCustomerPartsPk != 0) {
                            this.partNumberDataObj =  this.domain.selectedCustomerPartRel;
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#customerPartRelWarningModal').modal('show');
                    }
                    
                } else {
                    this.domain.selectedCustomerPartRel =  result.data.customerPartNumberRel;
                    this.partNumberDataObj = this.domain.selectedCustomerPartRel;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    deletePartNumber() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoLocationRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gCustomerPartsPk": this.selectedPartNumber.gCustomerPartsPk,
            "customerNumber": this.selectedPartNumber.customerNumber,
            "businessUnit" : this.selectedPartNumber.businessUnit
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

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedPartNumberIndex = 0;
                self.selectedPartNumber = self.partNumberDataObj[self.selectedPartNumberIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.partNumberDataEdited == false) {
                self.selectedPartNumberIndex = self.partNumberDataObj.indexOf(e.selectedRowsData[0]);
                self.selectedPartNumber = self.partNumberDataObj[self.selectedPartNumberIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedPartNumberIndex);
            }

        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (self.partNumberDataEdited == false) {
                self.newRec = self.partNumberDataObj.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedPartNumberCopy = angular.copy(self.selectedPartNumber);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.partNumberDataObj.indexOf(e.data);
            if (self.partNumberDataEdited == true && index != self.selectedPartNumberIndex) {
                e.cancel = true;
            }
            self.oldRecord.gCustomerPartsPk = e.data.gCustomerPartsPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.partNumberDataObj);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.lookupPartNumber(${options.rowIndex})"></i>`)(self.scope));
                    };
                    col.validationRules = [
                        {
                            type: "required"
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "partNumber") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.partNumber = args.value;
                    self.partNumberDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption": lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption": lang.PART_DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly' 
            }
        ]
        return columns;
    }

    //navigation
    prevRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1 && this.selectedPartNumberIndex > 0) {
            this.selectedPartNumberIndex--;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
        }
    }

    nextRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1 && this.selectedPartNumberIndex < this.partNumberDataObj.length - 1) {
            this.selectedPartNumberIndex++;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
        }

    }

    firstRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1) {
            this.selectedPartNumberIndex = 0;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
        }

    }

    lastRecord() {
        if (this.partNumberDataObj && this.partNumberDataObj.length > 1) {
            this.selectedPartNumberIndex = this.partNumberDataObj.length - 1;
            this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
        }
    }

    allowFirst() {
        let result = (this.selectedPartNumberIndex > 0 ? true : false);
        if (this.partNumberDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.selectedPartNumberIndex > 0 ? true : false);
        if (this.partNumberDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.partNumberDataObj) {
            result = (this.selectedPartNumberIndex < (this.partNumberDataObj.length - 1) ? true : false);
            if (this.partNumberDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.partNumberDataObj) {
            result = (this.selectedPartNumberIndex < (this.partNumberDataObj.length - 1) ? true : false);
            if (this.partNumberDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    
    setParamOnError(){
        this.partNumberDataEdited = true;
        this.relationNewRecord = true;
    }

    //Find Form Start
    lookupPartNumber(rowIndex) {
        $log.info("lookupPartNumber");
        openPartNumberFindForm(this, true)
        angular.element('#partNumberQuery').modal('show');
    }
    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        this.selectedPartNumber.partNumber = rows[0].partNumber;
    }
    // Find FormEnd

}

export default CustomerMasterFormViewController;
