'use strinct';
import $log from 'hlog';

class NcActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request){
        return this.dataService.getNcActionHistoryList(request).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, vm){
        let columns = [
            {
                alignment:'center',
                dataField:'beforeStat',
                caption: 'Status Before'
            },
            {
                alignment:'center',
                dataField:'afterStat',
                caption: 'Status After'
            },
            {
                alignment:'center',
                dataField:'afterResp',
                caption: 'After Resp'
            },
            {
                alignment:'center',
                dataField:'afterDept',
                caption: 'After Dept'
            },
            {
                alignment:'center',
                dataField:'actionDate',
                caption: 'Date of Action',
                calculateCellValue: function (data) {
                    let cellvalue = data.actionDate ? vm.dateToFrmtDateDetailed(data.actionDate) : "";
                    return cellvalue;
                    },
            },
            {
                alignment:'center',
                dataField:'prevActionDate',
                caption: 'Date of Previous Action/Action Delay Time',
                calculateCellValue: function (data) {
                    let cellvalue = data.prevActionDate ? vm.dateToFrmtDateDetailed(data.prevActionDate) : "";
                    return cellvalue;
                    },
            },
            {
                alignment:'center',
                dataField:'actionBy',
                caption: 'Action By'
            },
            {
                alignment:'center',
                dataField:'revision',
                caption:'Revision'
            },
            {
                alignment:'center',
                dataField:'agingMtsn',
                caption: 'Has Comments',
                calculateCellValue: function (data) {
                    let cellvalue = data.agingMtsn ? 'X': '';
                    return cellvalue;
                    },
            }
        ];
        return columns;
    }
    getComments(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "NC";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new NcActionHistoryService(dataService);
    }
}

NcActionHistoryService.factory.$inject = ['dataService'];
export default NcActionHistoryService;
