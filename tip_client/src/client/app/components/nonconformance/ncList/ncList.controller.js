'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import lodash from 'lodash';
const REST = new WeakMap();

class NcListController extends NonConformanceController {
    constructor(dataService, ncListService, $state, $q, ncdomain, $scope) {
        super('ncList', dataService, $state, $q, $scope);

        REST.set(this, dataService); 
        this.ncListService = ncListService;
        this.dataservice = dataService;
        this.domain = ncdomain;
        this.domain.clear();
        this.gridContainer = 'gridContainer';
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

        this.vari;
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        this.activate();
    }
    
    activate() {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
            };
        this.gridConfig['columns'] = [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number',
                    visible: this.isSerailized
                }, {
                    alignment: 'center',
                    dataField: 'ncnumber',
                    caption: 'NC Number'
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
            ];
        this.gridConfig['onRowClick'] = (e) => {
            this.navigateBasedOnStatus(e.data);
        }, 
        this.gridConfig['onContentReady'] = (e) => {
            e.component.selectRowsByIndexes(0);
            var selectedRowKey = e.component.getKeyByRowIndex(0);
            $log.info('Selected row keys are : ', selectedRowKey);
            }
        this.gridConfig['onRowClick'] = (e) => {
            this.navigateBasedOnStatus(e.data);
        }
        this.gridConfig['onInitialized'] = (e) => {
            $log.info('Setting gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        this.gridConfig['onSelectionChanged'] = (selectedItems) => {
            // currently the rowclick is doing nav
            var data = selectedItems.selectedRowsData[0];
            this.selectedPartNumber = data.ncPn;
            this.selectedDescription = data.partDesc;
        }
        this.gridConfig['onCellPrepared'] = (e) => {
           //JPC 3/9/16 ID#31952 Add NC Summary tool tip 
            e.cellElement.mousemove( () => {
                if (e.rowType == 'data') {
                    let tooltip = e.data.ncSummary;
                    e.cellElement.attr('title', tooltip );
                }
            })
        }
		this.gridConfig['stateStoring'] = {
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
        this.getGridAndData();       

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
                this.vari = REST.get(this).returnLanguage();
                // console.log(this.vari);
            });
    }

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
