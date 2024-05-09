'use strict';
import $log from '../../../../hiram-logger.js';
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
        this.gridConfig = this.getGridConfiguration();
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
                        this.navigateToDispositionManager(nonconformanceListDto, null, false, null, null);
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
                    caption: 'Total NC Quantity'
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
                if (this.userHasSkill) {
                    this.navigateBasedOnStatus(e.data);
                } else {
                    this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
                    angular.element('#warningMess').modal('show');
                }
                
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
                //this.gridInstance.clearSelection();
            },
            onSelectionChanged: (selectedItems) => {
                // currently the rowclick is doing nav
                var data = selectedItems.selectedRowsData[0];
                if (data) {
                    this.selectedPartNumber = data.ncPn;
                    this.selectedDescription = data.partDesc;
                }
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
                    return this.dataService.setGridLayout(super.getUser(), 'nclist',e);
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
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                
                // filter out all status that aren't new, wcl or cls
                if (data.nonconformanceList) {
                    $log.info('data.nonconformanceList length before filtering', data.nonconformanceList.length);
                } else {
                    $log.warn('data.nonconformanceList is null');
                }
                this.userHasSkill = data.userHasSkill;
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
                    this.isDisabledCreateNonconformance = false;
                }
            });
    }

    clickCreateNonconformance() {
        if (this.userHasSkill) {
            if (this.isDisabledCreateNonconformance) {
                $log.info('isDisabledCreateNonconformance');
            } else {
                $log.info('not isDisabledCreateNonconformance');            
                this.NavToCreateNC(this.isSerailized, this.unallocatedSerialNumbers);
            }
        } else {
            this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
            angular.element('#warningMess').modal('show');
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
