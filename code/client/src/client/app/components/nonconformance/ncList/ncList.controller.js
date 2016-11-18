'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';

class NcListController extends NonConformanceController {
    constructor(dataService, ncListService, $state, $q, domain, $scope) {
        super('ncList', dataService, $state, $q, $scope);
        this.ncListService = ncListService;
        this.dataservice = dataService;
        this.domain = domain;
        this.domain.clear();

        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.gridConfig = null;
        this.flag = false;
        this.isDisabledCreateNonconformance = true;
        this.unallocatedSerialNumbers = null;
        this.atRework = null;
        this.isSerailized = super.getUser().getIsSerialized();

        this.navigateBasedOnStatus = (nonconformanceListDto) => {
            var status = nonconformanceListDto.ncStatus.toLowerCase();
            switch (status) {
                case 'new':
                    this.navigateToCreate(null, nonconformanceListDto, null, null);
                    break;
                case 'wcl':
                    this.navigateToClosure(nonconformanceListDto, null);
                    break;
                case 'wd':
                    if (nonconformanceListDto.activateDispositionManager == 'T') {
                        this.navigateToDispositionManager(nonconformanceListDto, null, false, false, true, null);
                    } else{
                        $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                    }
                    break;     
                case 'cls':
                    this.navigateToClosure(nonconformanceListDto, null);
                    break;
                default:
                    $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                    break;
            }
        };

        this.activate();
    }
    
    activate() {
        super.activate();
        
        this.gridConfig = this.getGridConfiguration();

        this.getGridAndData();
    }

    getGridConfiguration() {
        let gridConfig = {
            bindingOptions: {
                dataSource: 'vm.results'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            //cellClick: (e) => {
            //},
            columns: [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number',
                    visible: this.isSerailized
                }, {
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
                }, {
                    alignment: 'center',
                    dataField: 'ncStatus',
                    caption: 'Status'
                }, {
                    alignment: 'center',
                    dataField: 'ncQtyNc',
                    caption: 'Quantity'
                }, {                    
                    alignment: 'center',
                    dataField: 'stepOrder',
                    caption: 'Operation'
                }, {
                    alignment: 'center',
                    dataField: 'operationCode',
                    caption: 'Operation Code'
                }, {
                    alignment: 'center',
                    dataField: 'subStepOrder',
                    caption: 'Sub Step Order'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCreat',
                    dataType: 'string',
                    caption: 'Date Started'
                }, {
                    alignment: 'center',
                    dataField: 'ncInspector',
                    caption: 'Started By'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCls',
                    dataType: 'string',
                    caption: 'Date Completed'
                }, {
                    alignment: 'center',
                    dataField: 'ncWhoResp',
                    caption: 'Assigned To'
                }
            ],
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);
                var selectedRowKey = e.component.getKeyByRowIndex(0);
                $log.info('Selected row keys are : ', selectedRowKey);
            },
            onRowClick: (e) => {
                this.navigateBasedOnStatus(e.data);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
                //this.gridInstance.clearSelection();
            },
            onSelectionChanged: (selectedItems) => {
                // currently the rowclick is doing nav
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.ncPn;
                this.selectedDescription = data.partDesc;
            },            
            onCellPrepared: (e) => {
                //JPC 3/9/16 ID#31952 Add NC Summary tool tip 
                e.cellElement.mousemove( () => {
                    if (e.rowType == 'data') {
                        let tooltip = e.data.ncSummary;
                        e.cellElement.attr('title', tooltip );
                    }
                })
            },            
            selection: { mode: 'single' },
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'ncListingStorage'
            // },
            paging: {
                pageSize: 10
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'nclist');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'nclist',e)                    ;
                }
            },
            // pager: {
            //     showPageSizeSelector: true,
            //     showNavigationButtons: true,
            //     allowedPageSizes: [5, 10, 20]
            // },
            wordWrapEnabled: true
        };
        return gridConfig;
    }

    getGridAndData() {
        return this.ncListService.getData()
            .then(data => {
                $log.info('Received: ', data);
                // filter out all status that aren't new, wcl or cls
                if (data.nonconformanceList) {
                    $log.info('data.nonconformanceList length before filtering', data.nonconformanceList.length);
                } else {
                    $log.warn('data.nonconformanceList is null');
                }
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                //Server does the filter now.  Server is also querying without using Operation code if atRework = Y.
                // // filter the results from the server based on ncstatus
                this.atRework = this.dataservice.getUser().getAtRework().toLowerCase();
                this.results = data.nonconformanceList;
                $log.info('RESULTS: ', this.results);

                // Rework Operation.  Y
                //      Indicates nonconformance is being launched from the rework 0997 Operation
                //      The Operation code is ignored
                //      Create NC Button is disabled
                //      display NCs from any Operation at a status of WCL.
                // Rework Operation.  N
                //      Not a rework.  Normal display or create functionality.

                if (this.atRework === 'y') {  //mob 3/29/16 # 31271: Removed the serial number already allocated condition.
                    $log.info("atRework is 'y' so create nc is not allowed");
                    // button is disabled
                    this.isDisabledCreateNonconformance = true;
                } else {
                    // button is enabled
                    this.isDisabledCreateNonconformance = false;
                }
            });
    }
    
//     getGridAndData() {
//         return this.ncListService.getData()
//             .then(data => {
//                 $log.info('Received: ', data);
//                 // filter out all status that aren't new, wcl or cls
//                 if (data.nonconformanceList) {
//                     $log.info('data.nonconformanceList length before filtering', data.nonconformanceList.length);
//                 } else {
//                     $log.warn('data.nonconformanceList is null');
//                 }
//                 if (data.message) {
//                     this.$state.go('error', { data: data.message });                    
//                 }
//                 var serialnumbersHost = lodash.uniq(this.dataservice.getUser().getSerials());
//                 // set button
//                 //7. If all serial numbers from the host are allocated on the Nonconformances listed then disable the NC Create button.
//                 // All serial numbers are allocated and no more NCs can be created.
//                 var serialnumbersFromServer = [];
//                 lodash.forEach(data.nonconformanceList, function(row) {
//                     serialnumbersFromServer.push(row.sn);
//                 });
//                 serialnumbersFromServer = lodash.uniq(serialnumbersFromServer);

//                 // that is inclusive of all serial numbers passed in from the host then,
//                 this.unallocatedSerialNumbers = lodash.xor(serialnumbersFromServer, serialnumbersHost);
//                 $log.info('unallocatedSerialNumbers', this.unallocatedSerialNumbers);
//                 var serialNumbersAreAllAllocated = this.unallocatedSerialNumbers.length === 0;

//                 if (serialNumbersAreAllAllocated) {
//                     $log.info('All Serial Numbers are allocated so create nc is NOT allowed');
//                 } else {
//                     $log.info('Not all Serial Numbers are allocated so create nc is allowed');
//                 }

//                 // data.nonconformanceList = lodash.remove(data.nonconformanceList, function(row) {
//                 //     const status = row.ncStatus.toLowerCase();
//                 //     return status === 'cls' || status === 'new' || status === 'wcl';
//                 // });
//                 // $log.info('data.nonconformanceList length after filtering', data.nonconformanceList.length);

//                 //Server does the filter now.  Server is also querying without using Operation code if atRework = Y.
//                 // // filter the results from the server based on ncstatus
//                 this.atRework = this.dataservice.getUser().getAtRework().toLowerCase();
//                 // if (atRework === 'y') {
//                 //     // display NCs from any Operation at a status of WCL
//                 //     this.results = lodash.filter(data.nonconformanceList, function(row) {
//                 //         return row.ncStatus.toLowerCase() === 'wcl';
//                 //     });
//                 // }
//                 // if (atRework === 'n') {
//                 //     // Normal display or create functionality.
//                 //     this.results = data.nonconformanceList;
//                 // }
//                 this.results = data.nonconformanceList;
//                 $log.info('RESULTS: ', this.results);

//                 if (this.atRework === 'y') {
//                     $log.info("atRework is 'y' so create nc is not allowed");
//                 }
//                 // Rework Operation.  Y
//                 //      Indicates nonconformance is being launched from the rework 0997 Operation
//                 //      The Operation code is ignored
//                 //      Create NC Button is disabled
//                 //      display NCs from any Operation at a status of WCL.
//                 // Rework Operation.  N
//                 //      Not a rework.  Normal display or create functionality.

//                 if (this.atRework === 'y' || (this.isSerailized && serialNumbersAreAllAllocated) ) {  //|| (!this.isSerailized)
//                     // button is disabled
//                     this.isDisabledCreateNonconformance = true;
//                 } else {
//                     // button is enabled
//                     this.isDisabledCreateNonconformance = false;
//                 }

//                 //JPC 3/10/16 ID#31944 Customer no longer wants auto-navigation from this screen. But lets keep the code just in case they want something different. 
// /*                // 8.
//                 // If there is only 1 unique NC Number record returned from the server
//                 //      that is inclusive of all serial numbers passed in from the host then,
//                 // if the NC Status is "NEW",  navigate to the NC Create screen,
//                 // else navigate to "NC Closure" screen.
//                 var ncnumbers = [];
//                 lodash.forEach(data.nonconformanceList, function(row) {
//                     ncnumbers.push(row.ncnumber);
//                 });
//                 var uniqueNcNumbers = lodash.uniq(ncnumbers).length;

//                 if (uniqueNcNumbers === 1) {
//                     $log.info('If there is only 1 unique NC Number record returned from the server');
//                     $log.info('that is inclusive of all serial numbers passed in from the host then');
//                     if (this.isSerailized && serialNumbersAreAllAllocated) {
//                         var nonconformanceListDto = data.nonconformanceList[0];
//                         this.domain.setNonconformanceListDto(nonconformanceListDto);
//                         this.navigateBasedOnStatus(nonconformanceListDto);
// //                         if (data.nonconformanceList[0].ncStatus.toLowerCase() === 'new') {
// //                             $log.info('if the NC Status is "NEW",  navigate to the NC Create screen');
// //                             this.navigateToCreate(null, nonconformanceListDto, null, null);
// //                         } else {
// //                             $log.info('navigate to "NC Closure" screen.');
// //                             this.navigateBasedOnStatus(nonconformanceListDto);
// // //                            this.navigateToClosure(data.nonconformanceList[0]);
// //                         }                    
//                     } else {
//                         if (!this.isSerailized) {  
//                             var nonconformanceListDto = data.nonconformanceList[0];
//                             this.domain.setNonconformanceListDto(nonconformanceListDto);
//                             this.navigateBasedOnStatus(nonconformanceListDto);                            
//                         } else {                            
//                             $log.info('If there is only one unique NC Number but does not include all serial numbers passed in from the host then populate the grid and auto select (highlight) the first row.');
//                         }
//                     }
//                 } else {
//                     $log.info('If there are more than 1 unique NC Number records returned from the server, populate the grid and auto select (highlight) the first row.');
//                 }

//                 if (data.nonconformanceList && data.nonconformanceList.length === 0 && this.atRework === "n") {
//                     $log.info('If no rows are returned from the server query then the system creates a new NC record.');
//                     this.NavToCreateNC(this.isSerailized, serialnumbersHost);  //if serialized user picks serial numbers. 
//                 }
// */                
//             });
//     }

    clickCreateNonconformance() {
        if (this.isDisabledCreateNonconformance) {
            $log.info('isDisabledCreateNonconformance');
        } else {
            $log.info('not isDisabledCreateNonconformance');            
            this.NavToCreateNC(this.isSerailized, this.unallocatedSerialNumbers);
        }
    }
    NavToCreateNC(serialized, serialnumbersHost) {
        if (serialized) {
            this.navigateToSerialNumbersAssign(serialnumbersHost); //User picks serial numbers.
        } else { 
            this.navigateToQtySelect(); 
        }                            
    }    
}

export default NcListController;
