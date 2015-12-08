'use strict';

import $log from 'hlog';

class IpinspectionController {
    constructor(IpListingService) {
        this.name = 'ipinspection';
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
                caption: 'DateStarted'
            },{
                alignment: "center",
                dataField: 'startedBy',
                caption: 'StartedBy'
            },{
                alignment: "center",
                dataField: 'dateCompleted',
                caption: 'DateCompleted'
            },{
                alignment: "center",
                dataField: 'inspBy',
                caption: 'CompletedBy'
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
            location.href = "#app/ipinspectiondetail/" + e.data.serialNum + "/" + e.data.stepOrder + "/" + e.data.stepOrderSub;          
          }
          else if (data.length == 0){
              //TODO send to Create inspection detail
              location.href = "#app/ipinspectiondetail/";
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
        $log.info(e.data);
        //location.href = "#app/ipinspectiondetail";
        location.href = "#app/ipinspectiondetail/" + e.data.serialNum + "/" + e.data.stepOrder + "/" + e.data.stepOrderSub;
    }
}

export default IpinspectionController;
