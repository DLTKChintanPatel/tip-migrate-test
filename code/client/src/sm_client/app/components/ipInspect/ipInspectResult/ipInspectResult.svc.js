'use strict';
import $log from 'hlog';

class ipInspectResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIPInspectDTO(params) {
        return this.dataService.getIpInspectionDetails(params).then( data =>  data.data);
    }

    getIpMemoText(request){
        return this.dataService.getMemoText(request).then(result => result.data);
    }

    getTotalNcQtyForLinkedNC(params){
        return this.dataService.getTotalNcQtyForLinkedNC(params).then( data =>  data.data);
    }

    getDispositionListColumns(lang){
        //toad call for this page calls these tables, not sure which are needed:
        //IP_TYPE
        //G_ITEM_MASTER
        //IP_RECORD_TO_PROC
        //NONCONFORM
        //IP_TRANSACT ** MAIN ONE
        //SN_UPPER_LEVEL
        //work order MWI070617_001 has 5 dispositions to use
        //if work order is locked and nobody is using. delete the lock from G_LOCK_FILE
        return [
            {
                alignment: "center",
                dataField: 'a', //
                caption: lang.CONFIGURATION_CREATED
            },
            {
                alignment: "center",
                dataField: 'b', //IP_TRANSACT.SERIAL_NUM
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: "center",
                dataField: 'c', //IP_TRANSACT.HEAT_CODE 
                caption: lang.HEAT_CODE
            },
            {
                alignment: "center",
                dataField: 'd', //IP_TRANSACT.DATE_CODE
                caption: lang.DATE_CODE
            },
            {
                alignment: "center",
                dataField: 'e', //IP_TRANSACT.LOT_CODE
                caption: lang.LOT_CODE
            },
            {
                alignment: "center",
                dataField: 'f', //IP_TRANSACT.QUANTITY
                caption: lang.QUANTITY
            },
            {
                alignment: "center",
                dataField: 'g', //IP_TRANSACT.MRP_STATUS
                caption: lang.DISPOSITION_CODE
            },
            {
                alignment: "center",
                dataField: 'h', 
                caption: lang.REVISED_BY
            },
            {
                alignment: "center",
                dataField: 'i', //IP_TRANSACT.DATE_TRANSACT
                caption: lang.DATE_TRANSACTED
                //need hours/min/seconds
            },
            {
                alignment: "center",
                dataField: 'j',
                caption: lang.NC_NUMBER
            },
            {
                alignment: "center",
                dataField: 'k', //IP_TRANSACT.STORED_UID
                caption: lang.STORED_UID
            },
            {
                alignment: "center",
                dataField: 'k', //IP_TRANSACT.CONCATENATED_UID
                caption: lang.CONCAT_UID
            },
            {
                alignment: "center",
                dataField: 'k', //IP_TRANSACT.UID_CONFIRMED
                caption: lang.UID_CONFIRMED
            }
        ]
    }
    static factory(dataService) {
        return new ipInspectResultService(dataService);
    }
}

ipInspectResultService.factory.$inject = ['dataService'];
export default ipInspectResultService;
