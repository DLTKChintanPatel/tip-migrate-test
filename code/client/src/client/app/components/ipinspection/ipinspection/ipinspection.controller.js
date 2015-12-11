'use strict';
import $log from 'hlog';

class IpinspectionController {
    constructor(IpListingService, $state, dataService) {
        this.$state = $state;
        this.name = 'ipinspection';
        this.dataService = dataService;
        $log.info('getUserData: ' + JSON.stringify(dataService));  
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
    return this.ipservice.getIpInspectionListing(this.setQueryParmsForGrid())
        .then(data => {
          if (data.length == 1){
             $log.info('1 row returned.');
            this.$state.go("app.ipinspectiondetail", this.setQueryParms(data));            
          }
          else if (data.length == 0){
             $log.info('0 rows returned.');
            this.$state.go("app.ipinspectiondetail");
          }
          else{
             $log.info('more than 1 row returned.');
            this.gridConfig = this.gridConfiguration;
            this.gridConfig.dataSource = data;
            this.partNumber = data[0].partNumber;
            this.description = data[0].partDesc;
          }
          return this.gridConfig;
        });
  }

    navToIpInspectionDetail(e) {
        $log.info('navToIpInspectionDetail');
        if (e == undefined){
            this.$state.go("app.ipinspectiondetail");
        }
        else{
            $log.info('else e:' + JSON.stringify(e.data));            
            this.$state.go("app.ipinspectiondetail", {data:this.setQueryParms(e.data)});    
             this.partNumber = e.data.partNumber;
            this.description = e.data.partDesc;
        }
    }
    
    setQueryParmsForGrid(data){
        let parms = {};
  /*      parms.businessUnit = this.dataService.userData.businessUnit;
        parms.masterBusinessUnit = this.dataService.userData.masterBusinessUnit;
        parms.orderNum = this.dataService.postMessageData.OrderNum;
        parms.operation = this.dataService.postMessageData.Operation;
        parms.stepOrder = this.dataService.postMessageData.StepOrder;
        parms.subStepOrder = null;
        parms.serials = this.dataService.postMessageData.Serials;
        parms.ipType = this.dataService.postMessageData.IpType;
        parms.lotQty = null;
        parms.location = null;
        parms.factory = null;
        parms.workCenter = null;
        parms.drawingRev = null;
        parms.releaseNum = null;
        parms.warehouse = null;
        parms.programCode = null;
        parms.processCodes = null;
          */
       //  $log.info('Parms for Grid: ' + JSON.stringify(parms));  
        return parms;
    }
    
      setQueryParms(data){
          let parms = { serialNum:data.serialNum,  stepOrder:data.stepOrder,  stepOrderSub:data.stepOrderSub};
      /*    parms.businessUnit = this.dataService.postMessageData.BusinessUnit;
          parms.masterBusinessUnit = this.dataService.postMessageData.masterBusinessUnit;
          parms.orderNum = this.dataService.postMessageData.OrderNum;
          parms.operation = this.dataService.postMessageData.Operation;
          parms.ipType = this.dataService.postMessageData.IpType;
          parms.serials = this.dataService.postMessageData.Serials;
          parms.lotQty = null;
            parms.location = null;
            parms.factory = null;
            parms.workCenter = null;
            parms.drawingRev = null;
            parms.releaseNum = null;
            parms.warehouse = null;
            parms.programCode = null;
            parms.processCodes = null;
          */
        $log.info('Parms for Detail: ' + JSON.stringify(parms));  

        return parms;
    }
}

export default IpinspectionController;
