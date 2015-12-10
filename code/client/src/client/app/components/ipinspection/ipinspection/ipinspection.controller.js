'use strict';
import $log from 'hlog';

class IpinspectionController {
    constructor(IpListingService, $state, dataService) {
        this.$state = $state;
        this.name = 'ipinspection';
        this.dataService = dataService;
        this.hidden = true;
        this.ipservice = IpListingService;
        this.getGridAndData();
    }

    get gridConfiguration() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'serialNum',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'ispn',
                caption: 'SequenceNumber'
            },{
                alignment: "center",
                dataField: 'ispnStatus',
                caption: 'Status'
            },{
                alignment: "center",
                dataField: 'operationCode',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'StepOrder'
            },{
                alignment: "center",
                dataField: 'stepOrderSub',
                caption: 'SubStepOrder'
            },{
                alignment: "center",
                dataField: 'dateInsp',
                caption: 'Date Started',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'startedBy',
                caption: 'Started By'
            },{
                alignment: "center",
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'inspBy',
                caption: 'Completed By'
            }
        ];
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e)=> { this.navToIpInspectionDetail(e);},
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ipInspectionStorage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };

        return result;
    }

    getGridAndData(){
        $log.info('ipservice getData()');
        return this.ipservice.getIpInspectionListing()
            .then(data => {
                if (data.length == 1){
                    this.$state.go("app.ipinspectiondetail", { serialNum:data.serialNum,  stepOrder:data.stepOrder,  stepOrderSub:data.stepOrderSub});
                }
                else if (data.length == 0){
                    this.$state.go("app.ipinspectiondetail");
                }
                else{
                    this.gridConfig = this.gridConfiguration;
                    this.gridConfig.dataSource = data;
                    this.partNumber = data[0].partNumber;
                    this.description = data[0].partDesc;
                    $log.info('grid config: ' + angular.fromJson(this.gridConfig));
                    $log.info('date:' + angular.fromJson(data));
                }
                return this.gridConfig;
            });
    }

    navToIpInspectionDetail(e) {
        $log.info('navToIpInspectionDetail');
        $log.info('e ' + e);
        if (e == undefined){
            this.$state.go("app.ipinspectiondetail");
        }
        else{
            $log.info('else e:' + JSON.stringify(e.data));
            this.$state.go("app.ipinspectiondetail", { serialNum:e.data.serialNum,  stepOrder:e.data.stepOrder,  stepOrderSub:e.data.stepOrderSub});
        }
    }
}

export default IpinspectionController;
