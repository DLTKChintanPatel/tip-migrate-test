// LINT_TAG 4368089791DF90189848171F1F89E2FDFB768034F663F984B8EB35C7A59F3900
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance } from './../../../grid/grid.controller';

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterPartNumberService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterPartNumberService = customerMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberDataEdited = false;
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);
        //this.setScreenData();
        let self = this;
/*         $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.partNumberDataEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        });
 */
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

/*     setScreenData() {
        if (this.domain.selectedCustomerSiteData) {
            this.selectedPartNumberListGridIndex = 0;
            this.selectedPartNumberListGrid = this.domain.selectedCustomerSiteData[this.selectedPartNumberListGridIndex];
            this.partNumberDataObj = this.domain.selectedCustomerSiteData;
        } else {
            this.partNumberDataObj = {};
        }
        this.partNumberDataEdited = false;
        this.partNumberNewRecord = false;
    } */

   
    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.partNumberDataObj.length > 0) {
                if (keys.length == 0 && self.selectedPartNumberListGrid == null) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedPartNumberListGridIndex = 0;
                    self.selectedPartNumberListGrid = (self.partNumberDataObj && self.partNumberDataObj.length > 0) ? self.partNumberDataObj[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.partNumberDataObj.indexOf(self.selectedPartNumberListGrid));
                    self.selectedPartNumberListGridIndex = self.partNumberDataObj.indexOf(self.selectedPartNumberListGrid);
                    self.selectedPartNumberListGrid = self.partNumberDataObj[self.partNumberDataObj.indexOf(self.selectedPartNumberListGrid)];
                }
                self.getCustomerSitePartNumberData();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.selectedPartNumberListGridIndex = self.partNumberDataObj.indexOf(e.selectedRowsData[0]);
            // self.selectedPartNumberListGrid = self.partNumberDataObj[self.partNumberDataObj.indexOf(e.selectedRowsData[0])];
            // self.getCustomerSitePartNumberData();           
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data) {
                self.selectedPartNumberListGrid = e.data;
                self.getCustomerSitePartNumberData();
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.PART_DESCRIPTION 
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

}

export default CustomerMasterFormViewController;
