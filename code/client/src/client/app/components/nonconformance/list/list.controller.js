'use strict';
import $log from 'hlog';

class ListController {
    constructor($log){
        this.name = 'list';
        this.hidden = true;

        this.gridConfiguration=()=> {
            let result = {
                dataSource: [
                    {
                        SerialNumber: 'GE12446',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/15/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12447',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12448',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '34f778',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12449',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12450',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/1/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '24f5',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12451',
                        NCNumber: 'PD00011239',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12452',
                        NCNumber: 'PD00011240',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: 'ghj5644',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12453',
                        NCNumber: 'PD00011241',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '6deg',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12454',
                        NCNumber: 'PD00011241',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '345df',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12455',
                        NCNumber: 'PD00011242',
                        Status: 'WCL',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '',
                        CompletedBy: '',
                        PartNumber: '345345d',
                        Description: 'Some Description'
                    },
                    {
                        SerialNumber: 'GE12455',
                        NCNumber: 'PD00011244',
                        Status: 'WD',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '',
                        CompletedBy: '',
                        PartNumber: '124',
                        Description: 'Some Description'
                    }
                ],
                columns: [
                {
                    alignment: "center",
                    dataField: 'SerialNumber'
                },{
                    alignment: "center",
                    dataField: 'NCNumber',
                    caption: 'NC Number'
                },{
                    alignment: "center",
                    dataField: 'Status'
                },{
                    alignment: "center",
                    dataField: 'Operation'
                },{
                    alignment: "center",
                    dataField: 'StepOrder'
                },{
                    alignment: "center",
                    dataField: 'SubStepOrder'
                },{
                    alignment: "center",
                    dataField: 'DateStarted'
                },{
                    alignment: "center",
                    dataField: 'StartedBy'
                },{
                    alignment: "center",
                    dataField: 'DateCompleted'
                },{
                    alignment: "center",
                    dataField: 'CompletedBy'
                }
                ],
                wordWrapEnabled: true,
                rowAlternationEnabled: true,
                rowClick: function (selecteditems) {                
                    location.href = '#ncclosure';
                },
                selection: { mode: 'single' },
                stateStoring: {
                    enabled: true,
                    type: 'localStorage',
                    storageKey: 'storage'
                },
                headerFilter: {
                    visible: true
                },
                paging: {
                    pageSize: 10
                },
                pager: {
                    showPageSizeSelector: true,
                    showNavigationButtons: true,
                    allowedPageSizes: [5, 10, 20]
                }
            };
            return result;
        };
    }

    get navToIpInspectionDetail() {
        location.href = "#nctaskplanscreen";
    }

    get navToCreateNC() {
        $log.debug('Nave to Create NC Onclick');
        location.href = '#ncserialcreate';
    }
}

export default ListController;

//'use strict';
//import $log from 'hlog';

//$log.debug('Begin of NclistingController');
//class NclistingController {
//    constructor(){
//        $log.debug('Constructor NC Main Listing ');
//        this.name = 'nclisting';

//        this.gridDataSourceConfiguration = {
//            store: 
//        };
//    }

//    get gridConfiguration() {


//        let result = {
//            dataSource: this.gridDataSourceConfiguration,
//            columns: gridColumns,
//            wordWrapEnabled: true,
//            rowAlternationEnabled: true,
//            rowClick: function (selecteditems) {                
//                location.href = '#ncclosure';
//            },
//            selection: { mode: 'single' },
//            stateStoring: {
//                enabled: true,
//                type: 'localStorage',
//                storageKey: 'storage'
//            },
//            headerFilter: {
//                visible: true
//            },
//            paging: {
//                pageSize: 10
//            },
//            pager: {
//                showPageSizeSelector: true,
//                showNavigationButtons: true,
//                allowedPageSizes: [5, 10, 20]
//            }
//        };

//        return result;
//    }// End of Constructor

//    navToIpInspectionDetail() {
//        location.href = "#nctaskplanscreen";
//    }
    
//    navToCreateNC() {
//        $log.debug('Nave to Create NC Onclick');
//        location.href = '#ncserialcreate';
//    }

//}

//$log.debug('End of NclistingController');
//export default NclistingController;
