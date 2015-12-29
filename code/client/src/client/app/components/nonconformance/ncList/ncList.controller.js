'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';

class NcListController extends NonConformanceController{
    constructor(dataservice, ncListService, $state, $q, domain) {
        super('ncList', dataservice, $state, $q, domain);
        this.ncListService = ncListService;
        this.dataservice = dataservice;

        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.gridConfig = null;
        this.flag = false;
        this.isDisabledCreateNonconformance = true;

        this.navigateBasedOnStatus = (data) => {
            var status = data.ncStatus.toLowerCase();
            if (status === "new") {
                this.navigateToCreate(data);
            }
            if (status === "wcl") {
                this.navigateToClosure(data);
            }
            if (status === "cls") {
                this.navigateToClosure(data);
            }
            $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
        }
        this.activate();
    }

    activate() {
        this.gridConfig = {
            bindingOptions: {
                dataSource: 'vm.results'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            //cellClick: (e) => {
            //    debugger;
            //},
            columns: [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number'
                },{
                    alignment: 'center',
                    dataField: 'ncnumber',
                    caption: 'NC Number'
                    //,
                    //cellTemplate: function (container, options) {
                    //    var text = options.displayValue;
                    //    container[0].innerHTML = "<span class='ncnumber'>"
                    //        + text
                    //        + "</span><button type='button' class='btn btn-default btn-xs'><span class='glyphicon glyphicon-search' aria-hidden='true'></span></button>";
                    //},
                    //width:125
                },{
                    alignment: 'center',
                    dataField: 'ncStatus',
                    caption: 'Status'
                },{
                    alignment: 'center',
                    dataField: 'stepOrder',
                    caption: 'Step Order'
                },{
                    alignment: 'center',
                    dataField: 'operationCode',
                    caption:'Operation'
                },{
                    alignment: 'center',
                    dataField: 'subStepOrder',
                    caption:'Sub Step Order'
                },{
                    alignment: 'center',
                    dataField: 'ncDateCreat',
                    dataType: 'date',
                    caption: 'Date Started'
                },{
                    alignment: 'center',
                    dataField: 'ncInspector',
                    caption: 'Started By'
                },{
                    alignment: 'center',
                    dataField: 'ncDateCls',
                    dataType: 'date',
                    caption:'Date Completed'
                },{
                    alignment: 'center',
                    dataField: 'whoModified',
                    caption: 'Completed By'
                }
            ],
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.navigateBasedOnStatus(e.data);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
                this.gridInstance.clearSelection();
            },
            selection: {mode: 'single'},
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ncListingStorage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            onSelectionChanged: (selectedItems) => {
                var data = selectedItems.selectedRowsData[0];
                if (data.ncPn) {
                    this.selectedPartNumber = data.ncPn;
                } else {
                    // The Part number that will populate the identification screen on the Nonconformance.
                    // Part Number is a table driven field in TIPQA™ and could have alidation parameters
                    // set to require a valid entry. If the value is not passed the Part Number on the TIPQA™ Work Order will be used
                    this.selectedPartNumber = this.vm.dataservice.getUser().getOrderNum();
                }
                this.selectedDescription = data.partDesc;
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };

        this.getGridAndData();
    }

    getGridAndData() {
        var dataservice = this.dataservice;
        return this.ncListService.getData()
            .then(data => {
                $log.info("Received: ", data);
                var ds = this.dataservice;

                // filter the results from the server based on ncstatus
                var atRework = ds.getUser().getAtRework().toLowerCase();
                if (atRework === "y") {
                    // display NCs from any Operation at a status of WCL
                    this.results = lodash.filter(data.nonconformanceList, function(row) {
                        return row.ncStatus.toLowerCase() === "wcl";
                    });
                }
                if (atRework === "n") {
                    // Normal display or create functionality.
                    this.results = data.nonconformanceList;
                }
                $log.info("RESULTS: ", this.results);

                var serialnumbersHost = this.dataservice.getUser().getSerials();

                // set button
                //7. If all serial numbers from the host are allocated on the Nonconformances listed then disable the NC Create button.
                // All serial numbers are allocated and no more NCs can be created.
                var serialnumbersCopy = lodash.slice(serialnumbersHost, 0, serialnumbersHost.length);

                lodash.forEach(data.nonconformanceList, function(row) {
                    var serialnumber = row.sn;
                    lodash.remove(serialnumbersCopy, function() {
                        return lodash.includes(serialnumbersCopy, serialnumber);
                    });
                });

                var allSerialNumbersAreAllocated = serialnumbersCopy.length === 0;
                if (allSerialNumbersAreAllocated) {
                    $log.info("All Serial Numbers are allocated so create nc is not allowed");
                }

                if (dataservice.getUser().getAtRework().toLowerCase() === "y" || allSerialNumbersAreAllocated) {
                    // button is disabled
                    this.isDisabledCreateNonconformance = true;
                } else {
                    // button is enabled
                    this.isDisabledCreateNonconformance = false;
                }


                // 8.
                // If there is only 1 unique NC Number record returned from the server
                //      that is inclusive of all serial numbers passed in from the host then,
                // if the NC Status is “NEW”,  navigate to the NC Create screen,
                // else navigate to “NC Closure” screen.
                var ncnumbers = [];
                lodash.forEach(data.nonconformanceList, function(row) {
                    ncnumbers.push(row.ncnumber);
                });
                var uniqueNcNumbers = lodash.uniq(ncnumbers).length;

                // If there is only 1 unique NC Number record returned from the server
                if (uniqueNcNumbers === 1) {
                    // that is inclusive of all serial numbers passed in from the host then,
                    var resultSerialNumbers = [];
                    lodash.forEach(data.nonconformanceList, function(row) {
                        resultSerialNumbers.push(row.sn);
                    });

                    serialnumbersCopy = lodash.slice(serialnumbersHost, 0, serialnumbersHost.length);

                    // that is inclusive of all serial numbers passed in from the host then,
                    var serialNumbersAreInclusive = lodash.xor(lodash.uniq(resultSerialNumbers), serialnumbersCopy).length === 0;
                    if (serialNumbersAreInclusive) {
                        if (data.nonconformanceList[0].ncStatus.toLowerCase() === "new") {
                            // if the NC Status is “NEW”,  navigate to the NC Create screen,
                            this.navigateToCreate(data.nonconformanceList);
                        } else {
                            // else navigate to “NC Closure” screen.
                            this.navigateToClosure(data.nonconformanceList);
                        }
                    } else {
                        // 4. If there is only one unique NC Number but does not include all serial numbers passed in from the host,
                        //    then populate the grid and auto select (highlight) the first row.
                    }

                } else {
                    // If there are more than 1 unique NC Number records returned from the server, populate the grid and auto select (highlight) the first row.
                }

                // If no rows are returned from the server query then the system creates a new NC record.
                if (data.nonconformanceList.length === 0) {
                    this.navigateToCreate(null);
                }
            });
    }

    clickCreateNonconformance() {
        if (this.isDisabledCreateNonconformance) {
            $log.info("isDisabledCreateNonconformance");
        } else {
            $log.info("isDisabledCreateNonconformance");
            this.navigateToSerialNumbersAssign(null);
        }
    }
}

NcListController.$inject = ['dataService', 'ncListService', '$state', '$q'];
export default NcListController;
